import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import apiClient from '../../services/api/client';

const initialForm = {
  nombre_empresa: '',
  nombre_contacto: '',
  correo: '',
  telefono: '',
  asunto: '',
  mensaje: '',
  tipo_servicio: 'otro'
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!form.nombre_contacto.trim()) return t('contact.error_name_required');
    if (!form.correo.trim()) return t('contact.error_email_required');
    if (!/\S+@\S+\.\S+/.test(form.correo)) return t('contact.error_email_invalid');
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) return t('contact.error_message_min_length');
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        nombre_empresa: form.nombre_empresa || null,
        nombre_contacto: form.nombre_contacto,
        correo: form.correo,
        telefono: form.telefono || null,
        asunto: form.asunto || t('contact.default_subject'),
        mensaje: form.mensaje,
        tipo_servicio: form.tipo_servicio
      };

      const { data } = await apiClient.post('/message', payload);
      if (data?.success) {
        toast.success(t('contact.success_message'));
        setForm(initialForm);
      } else {
        toast.error(data?.error || t('contact.error_sending'));
      }
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
      toast.error(err?.response?.data?.error || t('contact.error_sending'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white pt-28 pb-16 px-4 sm:px-6">
      <section className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-semibold">{t('contact.title')}</h1>
          <p className="text-gray-300 mt-3 text-lg">
            {t('contact.description')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 p-7"
          >
            <h2 className="text-2xl font-semibold mb-6">{t('contact.contact_info')}</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-400/30 flex items-center justify-center flex-shrink-0">
                  <FiMail className="text-primary-300 text-lg" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.email_label')}</p>
                  <p className="text-white font-medium">{t('contact.email')}</p>
                  <p className="text-gray-400 text-sm mt-1">{t('contact.email_response_time')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-400/30 flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-primary-300 text-lg" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.phone_label')}</p>
                  <p className="text-white font-medium">{t('contact.phone')}</p>
                  <p className="text-gray-400 text-sm mt-1">{t('contact.phone_hours')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500/15 border border-primary-400/30 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-primary-300 text-lg" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.location_label')}</p>
                  <p className="text-white font-medium">{t('contact.location')}</p>
                  <p className="text-gray-400 text-sm mt-1">{t('contact.location_detail')}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-gray-900/70 overflow-hidden">
              <div className="p-5 border-b border-white/10">
                <p className="text-sm text-gray-300 font-medium">Encuéntranos en Pereira</p>
                <p className="text-gray-400 text-xs mt-1">Cra. 7 # 24-45, Centro, Pereira, Risaralda</p>
              </div>
              <div className="relative h-64">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-75.7105%2C4.8085%2C-75.6955%2C4.8235&layer=mapnik&marker=4.816%2C-75.703"
                  className="w-full h-full border-0"
                  loading="lazy"
                  title="Mapa de Pereira, Risaralda"
                />
                <div className="absolute bottom-2 left-2 bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-white">
                  Pereira, Risaralda · Colombia
                </div>
              </div>
              <div className="p-4 bg-gray-800/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-300">
                    <span className="font-medium">Coordenadas:</span> 4.816°N, 75.703°W
                  </div>
                  <a
                    href="https://maps.google.com/?q=Pereira,Risaralda,Colombia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Abrir en Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <h3 className="text-lg font-semibold text-gray-300">Horario de atención</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Lunes a Viernes</span>
                  <span className="text-white">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Sábados</span>
                  <span className="text-white">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Domingos</span>
                  <span className="text-gray-400">Cerrado</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="rounded-2xl border border-white/10 bg-white/5 p-7 space-y-4"
          >
            <h2 className="text-2xl font-semibold mb-1">{t('contact.send_message')}</h2>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.name_label')} *</label>
              <input
                name="nombre_contacto"
                value={form.nombre_contacto}
                onChange={onChange}
                className="w-full h-11 rounded-lg bg-gray-900/70 border border-white/10 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition"
                placeholder={t('contact.name_placeholder')}
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.email_label')} *</label>
              <input
                type="email"
                name="correo"
                value={form.correo}
                onChange={onChange}
                className="w-full h-11 rounded-lg bg-gray-900/70 border border-white/10 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition"
                placeholder={t('contact.email_placeholder')}
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.company_label')}</label>
              <input
                name="nombre_empresa"
                value={form.nombre_empresa}
                onChange={onChange}
                className="w-full h-11 rounded-lg bg-gray-900/70 border border-white/10 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition"
                placeholder={t('contact.company_placeholder')}
                maxLength={120}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.phone_label')}</label>
              <input
                name="telefono"
                value={form.telefono}
                onChange={onChange}
                className="w-full h-11 rounded-lg bg-gray-900/70 border border-white/10 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition"
                placeholder={t('contact.phone_placeholder')}
                maxLength={20}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.subject_label')}</label>
              <input
                name="asunto"
                value={form.asunto}
                onChange={onChange}
                className="w-full h-11 rounded-lg bg-gray-900/70 border border-white/10 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition"
                placeholder={t('contact.subject_placeholder')}
                maxLength={200}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block mb-1.5">{t('contact.message_label')} *</label>
              <textarea
                name="mensaje"
                value={form.mensaje}
                onChange={onChange}
                rows={6}
                className="w-full rounded-lg bg-gray-900/70 border border-white/10 px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary-400/60 focus:border-primary-400/60 transition resize-none"
                placeholder={t('contact.message_placeholder')}
                required
                minLength={10}
              />
            </div>

            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-gradient-to-r from-primary-600 to-cyan-500 hover:from-primary-500 hover:to-cyan-400 text-white font-semibold transition shadow-[0_12px_28px_rgba(34,211,238,0.2)] inline-flex items-center justify-center gap-2"
            >
              {loading ? t('contact.sending') : t('contact.send_button')}
              <FiSend />
            </motion.button>
          </motion.form>
        </div>
      </section>
    </main>
  );
}
