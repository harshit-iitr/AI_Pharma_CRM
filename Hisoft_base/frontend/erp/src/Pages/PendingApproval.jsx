import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link } from '@inertiajs/react';

export default function PendingApproval({ auth }) {
    return (
        <GuestLayout>
            <Head title="Pending Approval" />

            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                {auth.user.approval_status === 'rejected' ? (
                    <span className="text-red-500 font-bold">Your registration request has been rejected by the administrator.</span>
                ) : (
                    <span>Thanks for signing up! Before getting started, you need to wait for an administrator to approve your account and assign your company. Please check back later.</span>
                )}
            </div>

            <div className="mt-4 flex items-center justify-between">
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:text-gray-400 dark:hover:text-gray-100 dark:focus:ring-offset-gray-800"
                >
                    Log Out
                </Link>
            </div>
        </GuestLayout>
    );
}
