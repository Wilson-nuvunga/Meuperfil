import { useState } from 'react';

const contacts = [
  {
    label: 'Telefone / WhatsApp',
    value: '833 353 590',
    href: 'https://wa.me/258833353590',
  },
  {
    label: 'Telefone alternativo',
    value: '869 914 960',
    href: 'tel:+258869914960',
  },
  {
    label: 'E-mail',
    value: 'wilsonnuvunga90@gmail.com',
    href: 'mailto:wilsonnuvunga90@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'Wilson Sérgio Nuvunga',
    href: 'https://www.linkedin.com/in/wilson-sérgio-b4210734a',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('Enviando...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Erro no envio');
      setStatus('Mensagem enviada! Obrigado.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('Não foi possível enviar. Tente novamente.');
    }
  };

  return (
    <section className="section" id="contact">
      <h2 className="section-title">
        Vamos <span>conversar</span>
      </h2>

      <p className="section-subtitle" style={{ textAlign: 'center' }}>
        Me conte sobre seu projeto ou oportunidade.
      </p>

      {/* Cartões de contacto direto */}
      <div className="contact-cards">
        {contacts.map(c => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="glass contact-card"
          >
            <span className="contact-icon">{c.icon}</span>
            <span className="contact-label">{c.label}</span>
            <span className="contact-value">{c.value}</span>
          </a>
        ))}
      </div>

    </section>
  );
}