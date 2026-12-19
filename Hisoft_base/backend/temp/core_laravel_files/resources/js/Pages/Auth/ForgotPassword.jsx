import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            <div className="mb-4 text-sm text-gray-400">
                Forgot your password? No problem. Enter your email address and we will send you a 6-digit OTP code to verify your identity and reset your password.
            </div>

            {status && (
                <div className="mb-4 text-sm font-medium text-emerald-450 bg-emerald-500/10 border border-emerald-500/20 py-2 px-3 rounded-lg">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    value={data.email}
                    className="mt-1 block w-full"
                    isFocused={true}
                    onChange={(e) => setData('email', e.target.value)}
                    required
                />

                <InputError message={errors.email} className="mt-2" />

                <div className="mt-4 flex items-center justify-end">
                    <PrimaryButton className="w-full justify-center" disabled={processing}>
                        Send Verification Code
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
