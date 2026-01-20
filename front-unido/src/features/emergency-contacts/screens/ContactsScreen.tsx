import { useEmergencyContacts } from '../hooks/useEmergencyContacts';

interface Contact {
  id: string;
  nombre: string;
  apellido: string;
  parentesco: string;
  telefono: string;
}

export const ContactsScreen = () => {
  const { contacts, readContacts, deleteContact } = useEmergencyContacts();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>CONTACTOS DE EMERGENCIA</h1>
      </div>

      <div style={styles.listPadding}>
        {contacts.map((item: Contact, index: number) => (
          <div
            key={item.id}
            style={{
              ...styles.card,
              animation: `fadeInUp 0.3s ease-out ${index * 100}ms forwards`,
              opacity: 0,
            }}
          >
            <div style={styles.sideAccent} />
            <div style={styles.cardContent}>
              <div style={styles.cardHeader}>
                <div style={styles.badge}>
                  <span style={styles.badgeText}>{index + 1}</span>
                </div>
                <span style={styles.dateText}>04/01/2026</span>
              </div>
              <h3 style={styles.nameText}>
                {item.nombre} {item.apellido}
              </h3>
              <p style={styles.subText}>
                {item.parentesco} • {item.telefono}
              </p>
            </div>

            <button 
              onClick={() => deleteContact(item.id)} 
              style={styles.deleteArea}
              aria-label="Eliminar contacto"
            >
              <span style={styles.deleteIcon}>🗑️</span>
            </button>
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        <button style={styles.voiceBtn} onClick={readContacts}>
          <span style={styles.voiceBtnText}>🎙️ LEER LISTA (VOZ)</span>
        </button>
      </div>

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { 
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh', 
    backgroundColor: '#1A1433' 
  },
  header: { 
    padding: '25px', 
    textAlign: 'center' 
  },
  headerTitle: { 
    color: '#FFF', 
    fontSize: '18px', 
    fontWeight: 'bold', 
    letterSpacing: '2px',
    margin: 0,
  },
  listPadding: { 
    padding: '20px',
    flex: 1,
    overflowY: 'auto',
  },
  card: {
    backgroundColor: '#D1D1D1',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'row',
    height: '100px',
    marginBottom: '15px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  sideAccent: { 
    width: '12px', 
    backgroundColor: '#3D2C6D' 
  },
  cardContent: { 
    flex: 1, 
    padding: '15px', 
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center' 
  },
  cardHeader: { 
    display: 'flex',
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: '5px' 
  },
  badge: { 
    backgroundColor: '#BDBDBD', 
    padding: '2px 6px', 
    borderRadius: '4px', 
    marginRight: '10px' 
  },
  badgeText: { 
    fontSize: '10px', 
    fontWeight: 'bold', 
    color: '#555' 
  },
  dateText: { 
    color: '#888', 
    fontSize: '10px' 
  },
  nameText: { 
    fontSize: '20px', 
    fontWeight: 'bold', 
    color: '#1A1433',
    margin: '5px 0',
  },
  subText: { 
    color: '#666', 
    fontSize: '13px',
    margin: 0,
  },
  deleteArea: { 
    width: '60px', 
    display: 'flex',
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#E0E0E0',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  deleteIcon: { 
    fontSize: '18px' 
  },
  footer: { 
    padding: '25px', 
    backgroundColor: '#251B45', 
    borderTopLeftRadius: '30px', 
    borderTopRightRadius: '30px' 
  },
  voiceBtn: { 
    backgroundColor: '#6B599E', 
    padding: '18px', 
    borderRadius: '30px', 
    textAlign: 'center',
    border: 'none',
    width: '100%',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  voiceBtnText: { 
    color: '#FFF', 
    fontWeight: 'bold',
    fontSize: '14px',
  }
};