import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import './ContactForm.css';

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [submitStatus, setSubmitStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // GANTI URL INI dengan endpoint dari Web2Phone
      const response = await fetch('https://web2phone.dev/api/submit/YOUR_WEB2PHONE_ENDPOINT', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.user_name,
          phone: data.user_phone,
          email: data.user_email,
          interest: data.interest,
          message: data.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Permintaan test drive berhasil dikirim! Admin akan segera menghubungi Anda via WhatsApp.',
        });
        reset();
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        throw new Error('Gagal mengirim');
      }
    } catch (error) {
      console.error('Error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Gagal mengirim permintaan. Silakan coba lagi.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
      {/* Form fields sama seperti sebelumnya */}
      <div className="form-row">
        <div className="form-group">
          <label>Nama Lengkap *</label>
          <input
            type="text"
            placeholder="Masukkan nama lengkap"
            {...register('user_name', { required: 'Nama wajib diisi' })}
            className={errors.user_name ? 'error' : ''}
          />
          {errors.user_name && <span className="error-message">{errors.user_name.message}</span>}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            placeholder="email@example.com"
            {...register('user_email', { 
              required: 'Email wajib diisi',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Email tidak valid'
              }
            })}
            className={errors.user_email ? 'error' : ''}
          />
          {errors.user_email && <span className="error-message">{errors.user_email.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Nomor Telepon *</label>
          <input
            type="tel"
            placeholder="08xx-xxxx-xxxx"
            {...register('user_phone', { 
              required: 'Nomor telepon wajib diisi',
              pattern: {
                value: /^[0-9]{10,13}$/,
                message: 'Nomor telepon tidak valid'
              }
            })}
            className={errors.user_phone ? 'error' : ''}
          />
          {errors.user_phone && <span className="error-message">{errors.user_phone.message}</span>}
        </div>

        <div className="form-group">
          <label>Ketertarikan *</label>
          <select
            {...register('interest', { required: 'Pilih ketertarikan' })}
            className={errors.interest ? 'error' : ''}
          >
            <option value="">Pilih ketertarikan</option>
            <option value="test-drive">Test Drive</option>
            <option value="price-info">Informasi Harga</option>
            <option value="booking">Booking Unit</option>
            <option value="service">Service & Parts</option>
          </select>
          {errors.interest && <span className="error-message">{errors.interest.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Pesan *</label>
        <textarea
          rows="4"
          placeholder="Tulis pesan Anda..."
          {...register('message', { required: 'Pesan wajib diisi' })}
          className={errors.message ? 'error' : ''}
        ></textarea>
        {errors.message && <span className="error-message">{errors.message.message}</span>}
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input type="checkbox" {...register('agreement', { required: 'Harap setuju untuk melanjutkan' })} />
          <span>Saya setuju untuk dihubungi oleh tim JAECOO Semarang</span>
        </label>
        {errors.agreement && <span className="error-message">{errors.agreement.message}</span>}
      </div>

      {submitStatus && (
        <div className={`submit-status ${submitStatus.type}`}>
          {submitStatus.message}
        </div>
      )}

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'Mengirim...' : 'Kirim Pesan'}
      </button>
    </form>
  );
};

export default ContactForm;