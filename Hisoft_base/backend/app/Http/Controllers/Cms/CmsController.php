<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Banner;
use App\Models\Cms\Faq;
use App\Models\Cms\Testimonial;
use App\Models\Cms\BlogCategory;
use App\Models\Cms\Blog;
use App\Models\Cms\GalleryAlbum;
use App\Models\Cms\GalleryItem;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CmsController extends Controller
{
    // === Banners ===
    public function getBanners()
    {
        return response()->json(Banner::orderBy('created_at', 'desc')->get());
    }

    public function storeBanner(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'image_path' => 'nullable|string',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:255',
            'type' => 'required|string',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('banners', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $banner = Banner::create($validated);
        return response()->json($banner, 201);
    }

    public function updateBanner(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $banner = Banner::findOrFail($id);
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'image_path' => 'nullable|string',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:255',
            'type' => 'sometimes|required|string',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('banners', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $banner->update($validated);
        return response()->json($banner);
    }

    public function deleteBanner(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $banner = Banner::findOrFail($id);
        $banner->delete();
        return response()->json(['message' => 'Banner deleted successfully']);
    }

    // === FAQs ===
    public function getFaqs()
    {
        return response()->json(Faq::orderBy('created_at', 'desc')->get());
    }

    public function storeFaq(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'question' => 'required|string',
            'answer' => 'required|string',
            'category' => 'nullable|string|max:100',
            'is_active' => 'boolean',
        ]);

        $faq = Faq::create($validated);
        return response()->json($faq, 201);
    }

    public function updateFaq(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $faq = Faq::findOrFail($id);
        $validated = $request->validate([
            'question' => 'sometimes|required|string',
            'answer' => 'sometimes|required|string',
            'category' => 'nullable|string|max:100',
            'is_active' => 'boolean',
        ]);

        $faq->update($validated);
        return response()->json($faq);
    }

    public function deleteFaq(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $faq = Faq::findOrFail($id);
        $faq->delete();
        return response()->json(['message' => 'FAQ deleted successfully']);
    }

    // === Testimonials ===
    public function getTestimonials()
    {
        return response()->json(Testimonial::orderBy('created_at', 'desc')->get());
    }

    public function storeTestimonial(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'client_name' => 'required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'review' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'image_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('testimonials', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $testimonial = Testimonial::create($validated);
        return response()->json($testimonial, 201);
    }

    public function updateTestimonial(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $testimonial = Testimonial::findOrFail($id);
        $validated = $request->validate([
            'client_name' => 'sometimes|required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'review' => 'sometimes|required|string',
            'rating' => 'sometimes|required|integer|min:1|max:5',
            'image_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('testimonials', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $testimonial->update($validated);
        return response()->json($testimonial);
    }

    public function deleteTestimonial(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->delete();
        return response()->json(['message' => 'Testimonial deleted successfully']);
    }

    // === Blog Categories ===
    public function getBlogCategories()
    {
        return response()->json(BlogCategory::withCount('blogs')->get());
    }

    public function storeBlogCategory(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);
        $validated['slug'] = Str::slug($validated['name']);

        $category = BlogCategory::create($validated);
        return response()->json($category, 201);
    }

    public function deleteBlogCategory(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $category = BlogCategory::findOrFail($id);
        $category->delete();
        return response()->json(['message' => 'Category deleted successfully']);
    }

    // === Blogs ===
    public function getBlogs()
    {
        return response()->json(Blog::with('category')->orderBy('created_at', 'desc')->get());
    }

    public function storeBlog(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'summary' => 'nullable|string',
            'content' => 'nullable|string',
            'category_id' => 'nullable|integer|exists:blog_categories,id',
            'banner_image' => 'nullable|string',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string',
            'status' => 'required|string|in:draft,published',
            'publish_date' => 'nullable|date',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . rand(1000, 9999);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('blogs', 'public');
            $validated['banner_image'] = '/storage/' . $path;
        }

        $blog = Blog::create($validated);
        return response()->json($blog, 201);
    }

    public function updateBlog(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $blog = Blog::findOrFail($id);
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'summary' => 'nullable|string',
            'content' => 'nullable|string',
            'category_id' => 'nullable|integer|exists:blog_categories,id',
            'banner_image' => 'nullable|string',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string',
            'status' => 'sometimes|required|string|in:draft,published',
            'publish_date' => 'nullable|date',
        ]);

        if (isset($validated['title'])) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . rand(1000, 9999);
        }

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('blogs', 'public');
            $validated['banner_image'] = '/storage/' . $path;
        }

        $blog->update($validated);
        return response()->json($blog);
    }

    public function deleteBlog(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $blog = Blog::findOrFail($id);
        $blog->delete();
        return response()->json(['message' => 'Blog deleted successfully']);
    }

    // === Gallery Albums ===
    public function getGalleryAlbums()
    {
        return response()->json(GalleryAlbum::withCount('items')->get());
    }

    public function storeGalleryAlbum(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $album = GalleryAlbum::create($validated);
        return response()->json($album, 201);
    }

    public function deleteGalleryAlbum(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $album = GalleryAlbum::findOrFail($id);
        $album->delete();
        return response()->json(['message' => 'Gallery Album deleted successfully']);
    }

    // === Gallery Items ===
    public function getGalleryItems()
    {
        return response()->json(GalleryItem::with('album')->orderBy('created_at', 'desc')->get());
    }

    public function storeGalleryItem(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'album_id' => 'nullable|integer|exists:gallery_albums,id',
            'title' => 'nullable|string|max:255',
            'type' => 'required|string|in:image,video',
            'file_path' => 'nullable|string',
        ]);

        if ($request->hasFile('file')) {
            $path = $request->file('file')->store('gallery', 'public');
            $validated['file_path'] = '/storage/' . $path;
        } elseif (!$request->filled('file_path')) {
            return response()->json(['message' => 'File or file path is required'], 422);
        }

        $item = GalleryItem::create($validated);
        return response()->json($item, 201);
    }

    public function deleteGalleryItem(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $item = GalleryItem::findOrFail($id);
        $item->delete();
        return response()->json(['message' => 'Gallery Item deleted successfully']);
    }
}
