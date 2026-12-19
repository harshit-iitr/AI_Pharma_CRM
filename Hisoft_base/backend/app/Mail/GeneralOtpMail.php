<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class GeneralOtpMail extends Mailable
{
    use Queueable, SerializesModels;

    public $otp;
    public $purpose;
    public $customSubject;

    /**
     * Create a new message instance.
     */
    public function __construct($otp, $purpose, $customSubject = 'Your OTP Code')
    {
        $this->otp = $otp;
        $this->purpose = $purpose;
        $this->customSubject = $customSubject;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->customSubject . ' - Hyper Info Soft',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.general_otp',
            with: [
                'otp' => $this->otp,
                'purpose' => $this->purpose,
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
