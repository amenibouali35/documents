import React, { useState } from 'react';

const ImmatriculationForm = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.formCard}>
        
        {/* --- HEADER (Republique Tunisienne & RNE) --- */}
        <div style={styles.header}>
          <div style={styles.headerRow}>
            <div style={styles.headerSide}>
              <p><strong>Présidence du Gouvernement</strong> [cite: 9]</p>
              <p>Centre National du Registre des Entreprises [cite: 10]</p>
              <p><strong>LE REGISTRE NATIONAL DES ENTREPRISES</strong> [cite: 11]</p>
              <p>Registre du Commerce : Personne Morale [cite: 11]</p>
            </div>
            <div style={styles.headerCenter}>
              <p>الجمهورية التونسية [cite: 1]</p>
              <p>République Tunisienne [cite: 8]</p>
            </div>
            <div style={{ ...styles.headerSide, textAlign: 'right' }}>
              <p><strong>رئاسة الحكومة</strong> [cite: 2]</p>
              <p>المركز الوطني لسجل المؤسسات [cite: 3]</p>
              <p><strong>السجل الوطني للمؤسسات</strong> [cite: 4]</p>
              <p>السجل التجاري : شخص معنوي [cite: 5]</p>
            </div>
          </div>

          <div style={styles.titleContainer}>
            <div style={styles.titleBox}>
              Demande immatriculation société Unipersonnelle à responsabilité limitée (SUARL) [cite: 12]
            </div>
            <div style={styles.titleBox}>
              مطلب تسجيل شركة الشخص الواحد ذات مسؤولية محدودة [cite: 6]
            </div>
          </div>

          <div style={styles.piecesRow}>
            <span><strong>Pièces demandées / الوثائق المطلوبة</strong> [cite: 13, 7]</span>
            <span style={{ fontSize: '12px' }}>www.registre-entreprises.tn [cite: 15]</span>
          </div>
        </div>

        <form>
          {/* --- SECTION 1: IDENTIFICATION --- */}
          <div style={styles.section}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>N° Certificat de réservation / رقم شهادة الحجز : [cite: 17, 16]</label>
                <input type="text" name="certif" style={styles.input} onChange={handleChange} />
              </div>
            </div>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Raison Sociale / الإسم الاجتماعي : [cite: 35, 23, 25]</label>
                <input type="text" name="raisonSociale" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>Nom Commercial / الإسم التجاري : [cite: 36, 18, 26]</label>
                <input type="text" name="nomCommercial" style={styles.input} onChange={handleChange} />
              </div>
            </div>
          </div>

          {/* --- SECTION 2: SIÈGE SOCIAL & ADRESSE ACTIVITÉ --- */}
          <h4 style={styles.sectionHeading}>Siège Social & Adresse d'activité / المقر وعنوان النشاط [cite: 38, 40, 30]</h4>
          <div style={styles.section}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Rue / الشارع : [cite: 39, 41]</label>
                <input type="text" name="rue" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>Ville / الولاية : [cite: 29, 32]</label>
                <input type="text" name="ville" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>Code Postal / الترقيم البريدي : [cite: 28, 31]</label>
                <input type="text" name="cp" style={styles.input} onChange={handleChange} />
              </div>
            </div>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Email / البريد الإلكتروني : [cite: 33]</label>
                <input type="email" name="email" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>No Tel / الهاتف : [cite: 42]</label>
                <input type="text" name="tel" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>RIB / المعرف البنكي : [cite: 37, 27]</label>
                <input type="text" name="rib" style={styles.input} onChange={handleChange} />
              </div>
            </div>
          </div>

          {/* --- SECTION 3: ACTIVITÉ --- */}
          <h4 style={styles.sectionHeading}>Détails de l'Activité / تفاصيل النشاط</h4>
          <div style={styles.section}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Objet d'activité / النشاط : [cite: 43, 68]</label>
                <textarea name="objet" style={{...styles.input, height: '50px'}} onChange={handleChange}></textarea>
              </div>
              <div style={styles.inputGroup}>
                <label>Code Activité / رمز النشاط : [cite: 44, 69]</label>
                <input type="text" name="codeAct" style={styles.input} onChange={handleChange} />
              </div>
            </div>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Capital / رأس المال : [cite: 49, 74]</label>
                <input type="text" name="capital" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>Durée de la société / مدة الشركة : [cite: 48, 73]</label>
                <input type="text" name="duree" style={styles.input} onChange={handleChange} />
              </div>
            </div>
          </div>

          {/* --- SECTION 4: L'ASSOCIÉ UNIQUE (Tableau) --- */}
          <h4 style={styles.sectionHeading}>L'associé unique / الشريك الوحيد [cite: 86, 87]</h4>
          <div style={styles.section}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Nom/Prénom [cite: 88]</th>
                  <th style={styles.th}>Nationalité [cite: 88]</th>
                  <th style={styles.th}>N° Identité [cite: 88]</th>
                  <th style={styles.th}>Parts [cite: 88]</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.td}><input type="text" style={styles.tableInput} onChange={handleChange} /></td>
                  <td style={styles.td}><input type="text" style={styles.tableInput} onChange={handleChange} /></td>
                  <td style={styles.td}><input type="text" style={styles.tableInput} onChange={handleChange} /></td>
                  <td style={styles.td}><input type="text" style={styles.tableInput} onChange={handleChange} /></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* --- SECTION 5: SIGNATURE & DATE --- */}
          <div style={styles.declarationBox}>
            <p style={styles.declarationText}>
              أصرح على الشرف أني تحققت من البيانات الواردة أعلاه و أشهد بصحتها [cite: 97] <br />
              Je déclare sur l'honneur avoir vérifié les renseignements fournis ci-dessus et certifie qu'ils sont exacts. [cite: 98]
            </p>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Date / التاريخ : [cite: 99, 100]</label>
                {/* Inputs mriglin bech tnajem tekteb fihom */}
                <input type="text" placeholder="JJ/MM/AAAA" style={styles.input} onChange={handleChange} />
              </div>
              <div style={styles.inputGroup}>
                <label>Signature / الامضاء : [cite: 101, 102]</label>
                <input type="text" placeholder="Votre signature ici" style={styles.input} onChange={handleChange} />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: { backgroundColor: '#f0f0f0', padding: '20px 0', display: 'flex', justifyContent: 'center', minHeight: '100vh' },
  formCard: { backgroundColor: '#fff', width: '95%', maxWidth: '900px', padding: '30px', border: '1px solid #000', color: '#000', fontFamily: 'Arial, sans-serif' },
  header: { marginBottom: '20px' },
  headerRow: { display: 'flex', justifyContent: 'space-between', fontSize: '10px' },
  headerSide: { width: '38%' },
  headerCenter: { width: '24%', textAlign: 'center', fontSize: '12px' },
  titleContainer: { display: 'flex', gap: '10px', margin: '15px 0' },
  titleBox: { border: '2px solid #000', padding: '8px', flex: 1, fontWeight: 'bold', textAlign: 'center', fontSize: '12px' },
  piecesRow: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #000', borderBottom: '1px solid #000', padding: '4px 0', marginBottom: '15px' },
  section: { marginBottom: '15px', padding: '10px', border: '1px solid #000' },
  sectionHeading: { fontSize: '13px', fontWeight: 'bold', marginBottom: '5px' },
  row: { display: 'flex', gap: '15px', marginBottom: '10px' },
  inputGroup: { display: 'flex', flexDirection: 'column', flex: 1 },
  input: { padding: '8px', border: '1px solid #000', marginTop: '4px', fontSize: '12px', width: '100%', boxSizing: 'border-box' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { border: '1px solid #000', padding: '5px', fontSize: '11px', backgroundColor: '#eee' },
  td: { border: '1px solid #000', padding: '0' },
  tableInput: { width: '100%', border: 'none', padding: '8px', boxSizing: 'border-box' },
  declarationBox: { marginTop: '20px', borderTop: '2px solid #000', paddingTop: '10px' },
  declarationText: { fontSize: '11px', fontWeight: 'bold', textAlign: 'center', marginBottom: '15px' }
};

export default ImmatriculationForm;