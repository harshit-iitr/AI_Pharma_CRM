import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { menuItems, getPermissionKey } from '@/Components/Sidebar';

export default function MenuPermissions({ companies, roles, permissions, filters }) {
    const [selectedCompanyId, setSelectedCompanyId] = useState(filters.company_id || '');
    const [selectedRoleName, setSelectedRoleName] = useState(filters.role_name || '');

    const { data, setData, post, processing, errors } = useForm({
        company_id: filters.company_id || '',
        role_name: filters.role_name || '',
        permissions: [],
    });

    // When filters change, we need to reload the page to get the data for the new combo
    const handleFilterChange = (companyId, roleName) => {
        setSelectedCompanyId(companyId);
        setSelectedRoleName(roleName);
        if (companyId && roleName) {
            router.get(
                route('admin.menu-permissions.index'),
                { company_id: companyId, role_name: roleName },
                { preserveState: true, replace: true }
            );
        }
    };

    // Flatten menu items to build the initial state
    useEffect(() => {
        if (!selectedCompanyId || !selectedRoleName) return;

        let allRoutes = [];
        menuItems.forEach((item) => {
            if (item.children) {
                item.children.forEach((child) => {
                    if (child.routeName) {
                        const permKey = getPermissionKey(child);
                        allRoutes.push({
                            route_name: permKey,
                            label: `${item.label} > ${child.label}`,
                            is_visible: permissions[permKey] !== undefined ? permissions[permKey] : true,
                        });
                    }
                });
            } else if (item.routeName && item.routeName !== 'dashboard') { // Skip dashboard
                const permKey = getPermissionKey(item);
                allRoutes.push({
                    route_name: permKey,
                    label: item.label,
                    is_visible: permissions[permKey] !== undefined ? permissions[permKey] : true,
                });
            }
        });

        setData((prev) => ({
            ...prev,
            company_id: selectedCompanyId,
            role_name: selectedRoleName,
            permissions: allRoutes,
        }));
    }, [permissions, selectedCompanyId, selectedRoleName]);

    const handleToggle = (routeName) => {
        setData('permissions', data.permissions.map(p => 
            p.route_name === routeName ? { ...p, is_visible: !p.is_visible } : p
        ));
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.menu-permissions.store'));
    };

    return (
        <AuthenticatedLayout
            title="Menu Permissions"
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Menu Permissions</h2>}
        >
            <Head title="Menu Permissions" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Company</label>
                                    <select
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                        value={selectedCompanyId}
                                        onChange={(e) => handleFilterChange(e.target.value, selectedRoleName)}
                                    >
                                        <option value="">Select a Company</option>
                                        {companies.map((company) => (
                                            <option key={company.id} value={company.id}>
                                                {company.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.company_id && <div className="text-red-500 text-sm mt-1">{errors.company_id}</div>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">User Category (Role)</label>
                                    <select
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                        value={selectedRoleName}
                                        onChange={(e) => handleFilterChange(selectedCompanyId, e.target.value)}
                                    >
                                        <option value="">Select a Role</option>
                                        {roles.map((role) => (
                                            <option key={role.id} value={role.name}>
                                                {role.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.role_name && <div className="text-red-500 text-sm mt-1">{errors.role_name}</div>}
                                </div>
                            </div>

                            {selectedCompanyId && selectedRoleName ? (
                                <form onSubmit={submit}>
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-medium">Configure Visible Menus</h3>
                                        <p className="text-sm text-gray-500 mb-4">Toggle the switches to show or hide specific menu links for this role in the selected company.</p>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {data.permissions.map((perm, index) => (
                                                <div key={perm.route_name} className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg shadow-sm">
                                                    <span className="text-sm font-medium">{perm.label}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggle(perm.route_name)}
                                                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                                                            perm.is_visible ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-600'
                                                        }`}
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                                                perm.is_visible ? 'translate-x-5' : 'translate-x-0'
                                                            }`}
                                                        />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-6 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                                        >
                                            {processing ? 'Saving...' : 'Save Permissions'}
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="text-center text-gray-500 py-10">
                                    Please select both a Company and a User Category to view and edit menu permissions.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
