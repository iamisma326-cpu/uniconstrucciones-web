import { useState, FormEvent, ChangeEvent } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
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
          <span className={styles.badge}>Contacto Técnico</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            ¿Listo para cimentar su próximo gran proyecto?
          </ScrollFloat>
          <p className={styles.desc}>
            Póngase en contacto con nuestra mesa de ingeniería. Realizamos cotizaciones detalladas, revisiones de planos estructurales, estudios geotécnicos y consultorías iniciales sin costo para proyectos corporativos.
          </p>

          <div className={styles.detailsList}>
            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Dirección Central</span>
                <div className={styles.detailValue}>Av. de la Ingeniería 450, Edificio Civilis, Piso 8, San Isidro, Lima, Perú</div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Phone size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Línea Directa de Obras</span>
                <div className={styles.detailValue}>+51 1 700-1200 / +51 987 654 321</div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Mail size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Consultas Técnicas y Licitaciones</span>
                <div className={styles.detailValue}>proyectos@civilis-ingenieria.com</div>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Clock size={20} />
              </div>
              <div>
                <span className={styles.detailLabel}>Horario de Atención</span>
                <div className={styles.detailValue}>Lunes a Viernes: 8:00 AM - 6:00 PM (Sábados: 9:00 AM - 1:00 PM)</div>
              </div>
            </GlassCard>
          </div>
        </div>

        <GlassCard variant="dark" className={styles.formCard}>
        <form onSubmit={handleSubmit} id="contact-form" noValidate className={styles.formElement}>
          {isSuccess && (
            <div className={styles.successMessage} id="form-success-alert">
              <CheckCircle size={20} />
              <span>¡Mensaje enviado con éxito! Un ingeniero de licitaciones se pondrá en contacto en menos de 24 horas hábiles.</span>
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
            <label className={styles.label} htmlFor="email">Correo Electrónico Corporativo *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ej: c.mendoza@constructora.com"
              value={form.email}
              onChange={handleChange}
              className={styles.input}
              disabled={isSubmitting}
            />
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="phone">Teléfono de Contacto (con código de país) *</label>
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
              placeholder="Describa el alcance de la obra, requerimientos estructurales primarios, área estimada, ubicación geográfica o plazos..."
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
                <Send size={18} /> Enviar Consulta Técnica
              </>
            )}
          </button>
        </form>
        </GlassCard>
      </div>
    </motion.section>
  );
}
