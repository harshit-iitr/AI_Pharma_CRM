import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyOtp({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        otp: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('verify-otp'));
    };

    const resendOtp = (e) => {
        e.preventDefault();
        post(route('resend-otp'));
    };

    return (
        <GuestLayout>
            <Head title="Verify OTP" />

            <div className="mb-4 text-sm text-gray-400">
                Thanks for signing up! Before getting started, could you verify your email address by entering the 6-digit OTP we just emailed to you? If you didn't receive the email, we will gladly send you another.
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 font-medium text-sm text-green-400">
                    A new verification link has been sent to the email address you provided during registration.
                </div>
            )}

            {status && status !== 'verification-link-sent' && (
                <div className="mb-4 font-medium text-sm text-green-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="otp" value="Verification Code (OTP)" />
                    <TextInput
                        id="otp"
                        type="text"
                        name="otp"
                        value={data.otp}
                        className="mt-1 block w-full tracking-[0.5em] text-center text-lg font-bold"
                        isFocused={true}
                        maxLength={6}
                        onChange={(e) => setData('otp', e.target.value.replace(/\D/g, ''))}
                        required
                    />
                    <InputError message={errors.otp} className="mt-2" />
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={resendOtp}
                        className="underline text-sm text-gray-400 hover:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
                    >
                        Resend OTP
                    </button>

                        <PrimaryButton disabled={processing || data.otp.length !== 6}>
                            Verify Code
                        </PrimaryButton>
                </div>
            </form>
            
            <div className="mt-6 flex justify-center">
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    type="button"
                    className="text-sm text-gray-500 hover:text-gray-300 underline focus:outline-none"
                >
                    Log Out and Return to Login
                </Link>
            </div>
        </GuestLayout>
    );
}
