import { useState } from "react";

/**
 * Composant ContactForm : affiche les inputs nécessaire à
 * l'envoi d'un message provenant d'une personne.
 */
function ContactForm() {
  /*
  formData : contient les données du formulaire
  errors : contient les erreurs pour chaque champ du formulaire
  submitSuccess : booleen pour indiquer si le formulaire a été soumis avec succès
  */
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Gestionnaire de changement des champs du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Si une erreur existe déjà pour ce champ, on relance la validation pour mise à jour en temps réel
    if (errors[name]) validateField(name, value);
  };

  // Fonction de validation pour un champ donné
  const validateField = (field, value) => {
    let error = '';
    switch (field) {
      case 'name':
        if (!value) error = 'Le nom est requis';
        else if (value.length < 2) error = 'Le nom doit contenir au moins 2 caractères';
        break;
      case 'email':
        if (!value) error = 'Email requis';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Email invalide';
        break;
      case 'phone':
        if (!value) error = 'Téléphone requis';
        else if (!/^0[1-9]\d{8}$/.test(value)) error = 'Téléphone invalide';
        break;
      case 'message':
        if (!value) error = 'Message requis';
        else if (value.length < 10) error = 'Message trop court';
        break;
    }
    setErrors(prev => ({ ...prev, [field]: error }));
    return error === '';
  };

  // Validation de tous les champs du formulaire avant soumission
  const validateAll = () => {
    let valid = true;
    Object.keys(formData).forEach(f => { if (!validateField(f, formData[f])) valid = false; });
    return valid;
  };

  // Gestionnaire de soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setErrors({});
  };

  // Calcul de la validité globale du formulaire : tous les champs remplis et sans erreurs
  const isFormValid = Object.values(formData).every(v => v) && Object.values(errors).every(e => !e);

  return (
    <form onSubmit={handleSubmit}>
      <label>Nom :</label>
      <input name="name" value={formData.name} onChange={handleChange} onBlur={e => validateField('name', e.target.value)} />
      {errors.name && <span className="error">{errors.name}</span>}

      <label>Email :</label>
      <input name="email" value={formData.email} onChange={handleChange} onBlur={e => validateField('email', e.target.value)} />
      {errors.email && <span className="error">{errors.email}</span>}

      <label>Téléphone :</label>
      <input name="phone" value={formData.phone} onChange={handleChange} onBlur={e => validateField('phone', e.target.value)} />
      {errors.phone && <span className="error">{errors.phone}</span>}

      <label>Message :</label>
      <textarea name="message" value={formData.message} onChange={handleChange} onBlur={e => validateField('message', e.target.value)} rows={4} />
      {errors.message && <span className="error">{errors.message}</span>}

      <button type="submit" disabled={!isFormValid}>Envoyer</button>

      {submitSuccess && <p className="success">✅ Message envoyé avec succès !</p>}
    </form>
  );
}

export default ContactForm;