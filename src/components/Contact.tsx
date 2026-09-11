import { useState, FormEvent, ChangeEvent } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Clock, User } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import { COMPANY } from '../data/company';
import styles from '../styles/Contact.module.css';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!form.name.trim()) {
      tempErrors.name = 'El nombre completo es requerido.';
      isValid = false;
    } else if (form.name.trim().length < 3) {
      tempErrors.name = 'El nombre debe tener al menos 3 caracteres.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      tempErrors.email = 'El correo electrónico es requerido.';
      isValid = false;
    } else if (!emailRegex.test(form.email)) {
      tempErrors.email = 'Ingrese un formato de correo electrónico válido (ej: nombre@empresa.com).';
      isValid = false;
    }

    const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
    if (!form.phone.trim()) {
      tempErrors.phone = 'El número de teléfono es requerido.';
      isValid = false;
    } else if (!phoneRegex.test(form.phone) || form.phone.trim().length < 7) {
      tempErrors.phone = 'Ingrese un número de teléfono válido.';
      isValid = false;
    }

    if (!form.message.trim()) {
      tempErrors.message = 'El mensaje es requerido.';
      isValid = false;
    } else if (form.message.trim().length < 10) {
      tempErrors.message = 'El mensaje debe detallar su proyecto (mínimo 10 caracteres).';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear specific error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setForm({ name: '', email: '', phone: '', message: '' });
        // Reset success state after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    }
  };

  return (
    <motion.section 
      className={`section-padding ${styles.contact}`} 
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <div className={styles.infoSection}>
          <span className={styles.badge}>Contacto</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Listos para cualquier consulta
          </ScrollFloat>
          <p className={styles.desc}>
            Brindamos asesoría técnica integral, adaptada a las características comerciales, técnicas y
            financieras de cada proyecto, proponiendo soluciones personalizadas y efectivas que optimicen
            resultados. Escríbanos y coordinemos una reunión.
          </p>

          <div className={styles.detailsList}>
            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Phone size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Teléfonos</span>
                {COMPANY.phones.map((phone) => (
                  <div className={styles.detailValue} key={phone.tel}>
                    <a href={`tel:${phone.tel}`}>{phone.number}</a>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Mail size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Correos de Contacto</span>
                {COMPANY.emails.map((email) => (
                  <div className={styles.detailValue} key={email.address}>
                    <a href={`mailto:${email.address}`}>{email.address}</a>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Oficina</span>
                <div className={styles.detailValue}>
                  {COMPANY.address.value}, {COMPANY.address.city}
                </div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Clock size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Horario de Atención</span>
                <div className={styles.detailValue}>Lunes a Viernes: 8:00 AM - 6:00 PM · Sábados: 9:00 AM - 1:00 PM</div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <User size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Contactos Comerciales</span>
                <div className={styles.detailValue}>
                  {COMPANY.leader.shortName} ({COMPANY.leader.credential}) — {COMPANY.leader.role}
                </div>
                <div className={styles.detailValue}>{COMPANY.leader.secondContact}</div>
              </div>
            </GlassCard>
          </div>
        </div>

        <GlassCard variant="dark" className={styles.formCard}>
        <form onSubmit={handleSubmit} id="contact-form" noValidate className={styles.formElement}>
          {isSuccess && (
            <div className={styles.successMessage} id="form-success-alert">
              <CheckCircle size={20} />
              <span>¡Mensaje enviado con éxito! Nuestro equipo se pondrá en contacto a la brevedad.</span>
            </div>
          )}

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="name">Nombre Completo *</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Ej: Ing. Carlos Mendoza"
              value={form.name}
              onChange={handleChange}
              className={styles.input}
              disabled={isSubmitting}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">Correo Electrónico *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ej: c.mendoza@empresa.com"
              value={form.email}
              onChange={handleChange}
              className={styles.input}
              disabled={isSubmitting}
            />
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="phone">Teléfono de Contacto *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Ej: +51 987 654 321"
              value={form.phone}
              onChange={handleChange}
              className={styles.input}
              disabled={isSubmitting}
            />
            {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="message">Detalle del Proyecto / Mensaje *</label>
            <textarea
              id="message"
              name="message"
              placeholder="Describa el alcance de la obra, requerimientos técnicos, área estimada, ubicación o plazos..."
              value={form.message}
              onChange={handleChange}
              className={styles.textarea}
              disabled={isSubmitting}
            />
            {errors.message && <span className={styles.errorText}>{errors.message}</span>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : (
              <>
                <Send size={18} /> Enviar Consulta
              </>
            )}
          </button>
        </form>
        </GlassCard>
      </div>
    </motion.section>
  );
}
