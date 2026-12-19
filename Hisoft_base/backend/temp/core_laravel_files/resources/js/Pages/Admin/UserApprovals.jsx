import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Modal from '@/Components/Modal';
import { useState } from 'react';
import InputLabel from '@/Components/InputLabel';

export default function UserApprovals({ auth, users, companies, roles }) {
    const [confirmingUserApproval, setConfirmingUserApproval] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const { data, setData, put, processing, reset, errors } = useForm({
        approval_status: 'approved',
        company_id: '',
        role: '',
    });

    const openApprovalModal = (user) => {
        setSelectedUser(user);
        setData({
            approval_status: user.approval_status,
            company_id: user.company_id || '',
            role: user.roles?.length > 0 ? user.roles[0].name : (user.requested_role || ''),
        });
        setConfirmingUserApproval(true);
    };

    const closeModal = () => {
        setConfirmingUserApproval(false);
        setTimeout(() => reset(), 200);
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.users.update', selectedUser.id), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">User Approvals</h2>}
        >
            <Head title="User Approvals" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th className="px-6 py-3">Name</th>
                                    <th className="px-6 py-3">Email</th>
                                    <th className="px-6 py-3">Requested Role</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3">Company</th>
                                    <th className="px-6 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                        <td className="px-6 py-4">{user.name}</td>
                                        <td className="px-6 py-4">{user.email}</td>
                                        <td className="px-6 py-4">
                                            {user.roles?.length > 0 ? (
                                                <span className="font-semibold text-indigo-400">{user.roles[0].name}</span>
                                            ) : (
                                                <span className="text-gray-500">{user.requested_role || 'None'}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs text-white ${
                                                user.approval_status === 'approved' ? 'bg-green-500' :
                                                user.approval_status === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'
                                            }`}>
                                                {user.approval_status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{user.company?.name || '-'}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <PrimaryButton onClick={() => openApprovalModal(user)}>Manage</PrimaryButton>
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete this user?')) {
                                                            router.delete(route('admin.users.destroy', user.id));
                                                        }
                                                    }}
                                                    className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-500 active:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <Modal show={confirmingUserApproval} onClose={closeModal}>
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                        Manage User: {selectedUser?.name}
                    </h2>

                    <div className="mt-4">
                        <InputLabel htmlFor="approval_status" value="Status" />
                        <select
                            id="approval_status"
                            className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                            value={data.approval_status}
                            onChange={(e) => setData('approval_status', e.target.value)}
                        >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                        {errors.approval_status && <div className="text-red-500 text-xs mt-1">{errors.approval_status}</div>}
                    </div>

                    <div className="mt-4">
                        <InputLabel htmlFor="role" value="Assign Role" />
                        <select
                            id="role"
                            className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                        >
                            <option value="">Select Role...</option>
                            {roles.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                        {errors.role && <div className="text-red-500 text-xs mt-1">{errors.role}</div>}
                    </div>

                    <div className="mt-4">
                        <InputLabel htmlFor="company_id" value="Assign Company" />
                        <select
                            id="company_id"
                            className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                            value={data.company_id}
                            onChange={(e) => setData('company_id', e.target.value)}
                        >
                            <option value="">Select Company...</option>
                            {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        {errors.company_id && <div className="text-red-500 text-xs mt-1">{errors.company_id}</div>}
                    </div>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>Cancel</SecondaryButton>
                        <PrimaryButton className="ms-3" disabled={processing}>
                            Save Changes
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
