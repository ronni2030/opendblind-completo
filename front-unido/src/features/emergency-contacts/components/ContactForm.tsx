import { useState } from 'react';

interface ContactFormData {
  nombre: string;
  apellido: string;
  telefono: string;
  parentesco: string;
}

interface ContactFormProps {
  onSave: (contact: ContactFormData) => void;
}

export const ContactForm = ({ onSave }: ContactFormProps) => {
  const [form, setForm] = useState<ContactFormData>({ 
    nombre: '', 
    apellido: '', 
    telefono: '', 
    parentesco: '' 
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.label}>NUEVO CONTACTO</h2>
      
      <input 
        type="text"
        placeholder="Nombre" 
        style={styles.input} 
        value={form.nombre}
        onChange={(e) => setForm({...form, nombre: e.target.value})}
      />
      
      <input 
        type="text"
        placeholder="Parentesco (Ej: Madre)" 
        style={styles.input} 
        value={form.parentesco}
        onChange={(e) => setForm({...form, parentesco: e.target.value})}
      />
      
      <input 
        type="tel"
        placeholder="Teléfono" 
        style={styles.input} 
        value={form.telefono}
        onChange={(e) => setForm({...form, telefono: e.target.value})}
      />
      
      <button 
        style={styles.btn} 
        onClick={handleSubmit}
        type="button"
      >
        <span style={styles.btnText}>GUARDAR CONTACTO</span>
      </button>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { 
    flex: 1, 
    backgroundColor: '#1A1433', 
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
  },
  label: { 
    color: 'white', 
    fontSize: '18px', 
    marginBottom: '30px', 
    textAlign: 'center', 
    fontWeight: 'bold',
    margin: '0 0 30px 0',
  },
  input: { 
    backgroundColor: '#3D2C6D', 
    color: 'white', 
    padding: '18px', 
    borderRadius: '15px', 
    marginBottom: '15px', 
    fontSize: '16px',
    border: 'none',
    outline: 'none',
  },
  btn: { 
    backgroundColor: '#FF4C4C', 
    padding: '20px', 
    borderRadius: '35px', 
    alignItems: 'center', 
    marginTop: '10px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
  },
  btnText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: '16px' 
  }
};