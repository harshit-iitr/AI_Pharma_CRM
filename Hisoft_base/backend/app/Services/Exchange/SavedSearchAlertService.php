<?php

namespace App\Services\Exchange;

use App\Models\Exchange\Listing;
use App\Models\Exchange\SavedSearch;
use App\Models\Exchange\User;

class SavedSearchAlertService
{
    /**
     * Notify users whose saved search alerts match a newly published listing.
     */
    public static function notifyMatchingSubscribers(Listing $listing): void
    {
        if ($listing->status !== 'active') {
            return;
        }

        $listing->loadMissing('category');
        $catSlug = $listing->category?->slug;

        $alerts = SavedSearch::where('is_active', true)
            ->where('user_id', '!=', $listing->user_id)
            ->get();

        foreach ($alerts as $alert) {
            if ($alert->category_slug && $alert->category_slug !== $catSlug) {
                continue;
            }
            if ($alert->city && stripos((string) $listing->city, $alert->city) === false) {
                continue;
            }
            if ($alert->bhk_type && strcasecmp((string) $listing->bhk_type, $alert->bhk_type) !== 0) {
                continue;
            }
            if ($alert->max_price !== null && (float) $listing->price > (float) $alert->max_price) {
                continue;
            }
            if ($alert->owner_only && $listing->listed_by !== 'owner') {
                continue;
            }
            if ($alert->parking_only && !$listing->parking_available) {
                continue;
            }

            $user = User::find($alert->user_id);
            if ($user) {
                $user->notifications()->create([
                    'type' => 'system',
                    'title' => "New Match: {$alert->label}",
                    'message' => "'{$listing->title}' in {$listing->city} at ₹" . number_format((float) $listing->price) . '/mo matches your saved search alert.',
                    'action_url' => "/listings/{$listing->id}",
                ]);
            }
        }
    }

    /**
     * Notify wishlist savers when a listing's monthly rent drops.
     */
    public static function notifyPriceDrop(Listing $listing, float $oldPrice, float $newPrice): void
    {
        if ($newPrice >= $oldPrice || $listing->status !== 'active') {
            return;
        }

        $savers = $listing->savedByUsers()->where('users.id', '!=', $listing->user_id)->get();
        foreach ($savers as $user) {
            $user->notifications()->create([
                'type' => 'system',
                'title' => 'Price Drop Alert!',
                'message' => "'{$listing->title}' dropped from ₹" . number_format($oldPrice) . ' to ₹' . number_format($newPrice) . '/mo.',
                'action_url' => "/listings/{$listing->id}",
            ]);
        }
    }
}
