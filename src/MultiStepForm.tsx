import { useState } from "react";

/**
 * Composant MultiStepForm : formulaire à plusieurs étapes
 * demandant à chaque étape des informations relative à l'utilisateur
 */
function MultiStepForm() {
  /*
  step : étape actuelle
  formData : données du formulaire
  */
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    newsletter: false,
    role: 'user'
  });

  // Met à jour un champ spécifique du formulaire
  const updateFormData = (field, value) =>
    setFormData(prev => ({ ...prev, [field]: value })); // Utilisation de la valeur précédente pour éviter d'écraser les autres champs

  const nextStep = () => setStep(prev => prev + 1);

  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div>
      <h2>Étape {step} / 4</h2>

      {step === 1 && <Step1 data={formData} onUpdate={updateFormData} onNext={nextStep} />}
      {step === 2 && <Step2 data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep} />}
      {step === 3 && <Step3 data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep} />}
      {step === 4 && <Step4 data={formData} onPrev={prevStep} onSubmit={() => alert('Formulaire soumis !')} />}
    </div>
  );
}

// Étape 1 : Informations personnelles
function Step1({ data, onUpdate, onNext }) {
  const isValid = data.name && data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

  return (
    <div>
      <label>Nom :</label>
      <input value={data.name} onChange={e => onUpdate('name', e.target.value)} />

      <label>Email :</label>
      <input value={data.email} onChange={e => onUpdate('email', e.target.value)} />

      <button onClick={onNext} disabled={!isValid}>Suivant</button>
    </div>
  );
}

// Étape 2 : Informations du compte
function Step2({ data, onUpdate, onNext, onPrev }) {
  const isValid = data.username.length >= 3 && data.password.length >= 8 && data.password === data.confirmPassword;

  return (
    <div>
      <label>Nom d'utilisateur :</label>
      <input value={data.username} onChange={e => onUpdate('username', e.target.value)} />

      <label>Mot de passe :</label>
      <input type="password" value={data.password} onChange={e => onUpdate('password', e.target.value)} />

      <label>Confirmer :</label>
      <input type="password" value={data.confirmPassword} onChange={e => onUpdate('confirmPassword', e.target.value)} />

      <button onClick={onPrev}>Précédent</button>
      <button onClick={onNext} disabled={!isValid}>Suivant</button>
    </div>
  );
}

// Étape 3 : Préférences
function Step3({ data, onUpdate, onNext, onPrev }) {
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={data.newsletter}
          onChange={e => onUpdate('newsletter', e.target.checked)}
        />
        S'abonner à la newsletter
      </label>

      <label>Rôle :</label>
      <select value={data.role} onChange={e => onUpdate('role', e.target.value)}>
        <option value="user">Utilisateur</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={onPrev}>Précédent</button>
      <button onClick={onNext}>Suivant</button>
    </div>
  );
}

// Étape 4 : Récapitulatif
function Step4({ data, onPrev, onSubmit }) {
  return (
    <div>
      <h3>Récapitulatif</h3>
      <p>Nom : {data.name}</p>
      <p>Email : {data.email}</p>
      <p>Username : {data.username}</p>
      <p>Newsletter : {data.newsletter ? 'Oui' : 'Non'}</p>
      <p>Rôle : {data.role}</p>

      <button onClick={onPrev}>Précédent</button>
      <button onClick={onSubmit}>Soumettre</button>
    </div>
  );
}

export default MultiStepForm;