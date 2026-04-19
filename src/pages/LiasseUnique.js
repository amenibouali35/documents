import React, { useState } from "react";

const LiasseUnique = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.formCard}>
        {/* --- Header: République Tunisienne --- */}
        <div style={styles.header}>
          <p style={styles.countryName}>République Tunisienne</p>
          <h1 style={styles.mainTitle}>Liasse Unique</h1>
          <h2 style={styles.subTitle}>Dépôt de Déclaration d'Investissement</h2>
          <p style={styles.lawText}>
            Loi de l'Investissement N°2016-71 du 30 Septembre 2016
          </p>
        </div>

        {/* --- Obligations du Promoteur (Box m-cadri) --- */}
        <div style={styles.obligationsBox}>
          <h3 style={styles.boxTitle}>Obligations du Promoteur</h3>
          <ul style={styles.list}>
            <li>
              Informer de tout changement concernant les données mentionnées
              dans l'attestation de dépôt de déclaration.{" "}
            </li>
            <li>
              Commencer l'exécution des investissements dans un délai d'un an à
              partir de la date d'obtention de l'attestation.{" "}
            </li>
            <li>
              Réaliser le programme d'investissement au cours des quatre années
              à partir de la date d'obtention de l'attestation.{" "}
            </li>
            <li>
              Les avantages seront déchus en cas de non respect des dispositions
              de la présente loi.{" "}
            </li>
          </ul>
        </div>

        {/* --- Formulaire: Données du Déposant --- */}
        <form style={styles.form}>
          {/* --- SECTION: IDENTIFICATION DU DÉCLARANT --- */}
          <h3 style={styles.tableHeader}>
            Identification du Déclarant (le promoteur)
          </h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>Nom et Prénom</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Nationalité</td>
                <td style={styles.tdInput}>
                  Résident <input type="checkbox" /> Non Résident{" "}
                  <input type="checkbox" />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Tunisien Résident à l'étranger</td>
                <td style={styles.tdInput}>
                  oui <input type="checkbox" /> non <input type="checkbox" />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Pays de Résidence</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Date et lieu de Naissance</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Niveau d'éducation</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Diplôme</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Qualité (gérant/promoteur)</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Raison Sociale</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Pièce d'identité</td>
                <td colSpan="3" style={styles.tdInput}>
                  N° CIN........................................... / N°
                  Passeport...........................................
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Date et lieu de délivrance</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Adresse</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Ville</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Code Postal</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Tél / GSM</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Fax</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Adresse Electronique</td>
                <td colSpan="3" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: INFORMATIONS SUR L'ENTREPRISE --- */}
          <h3 style={styles.tableHeader}>Informations sur l’Entreprise</h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>
                  Nom (Raison sociale/Nom commercial)
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>
                  Le gérant / le représentant légal
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Siège social</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>N° Registre de commerce</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Matricule fiscale et douanière</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Capital social</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Forme juridique</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Participation étrangère</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>
                  Répartition de la participation étrangère
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>N° CNSS</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Tél</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Fax</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Adresse électronique</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>
                  Répartition de la participation locale
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: INFORMATIONS GÉNÉRALES SUR LE PROJET --- */}
          <h3 style={styles.tableHeader}>
            Informations Générales sur le projet
          </h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>Régime d’investissement</td>
                <td style={styles.tdInput}>
                  Total. Export <input type="checkbox" />{" "}
                  ou........................................................................
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Nature du projet</td>
                <td style={styles.tdInput}>
                  Création <input type="checkbox" /> Extension{" "}
                  <input type="checkbox" /> Renouvellement{" "}
                  <input type="checkbox" />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Secteur</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Activité</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Activités secondaires</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>
                  Insertion du projet dans une filière économique
                </td>
                <td style={styles.tdInput}>
                  Oui <input type="checkbox" /> Non <input type="checkbox" />{" "}
                  Nom de la filière économique :................................
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Données détaillées sur le projet</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: AUTORISATIONS / CAHIERS DE CHARGES --- */}
          <h3 style={styles.tableHeader}>
            Autorisations / cahiers de charges nécessaires au projet
          </h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>Autorisation N°1</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Autorisation N°2</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>...</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: LIEU D'IMPLANTATION DU PROJET --- */}
          <h3 style={styles.tableHeader}>Lieu d’implantation du projet</h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>Gouvernorat</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Délégation</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Imada</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Lieu/adresse</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Le port</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Surface totale</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Surface occupée</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Surface couverte</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>Mode d’occupation</td>
                <td style={styles.tdInput}>
                  <div style={styles.checkboxGrid}>
                    <span>
                      propriétaire <input type="checkbox" />
                    </span>
                    <span>
                      procuration <input type="checkbox" />
                    </span>
                    <span>
                      location terrain privé <input type="checkbox" />
                    </span>
                    <span>
                      location terrain de l'état <input type="checkbox" />
                    </span>
                    <span>
                      occupation domaine maritime public{" "}
                      <input type="checkbox" />
                    </span>
                    <span>
                      groupement de développement <input type="checkbox" />
                    </span>
                    <span>
                      sté de mise en valeur agricole <input type="checkbox" />
                    </span>
                    <span>
                      coopérative <input type="checkbox" />
                    </span>
                    <span>
                      occupation individuelle <input type="checkbox" />
                    </span>
                  </div>
                  <div style={{ marginTop: "5px" }}>
                    ...........................................................................................................................
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: EMPLOIS --- */}
          <h3 style={styles.tableHeader}>Emplois</h3>
          <table style={styles.mainTable}>
            <tbody>
              {/* Emplois prévus */}
              <tr>
                <td style={styles.tdLabel}>Nombre d'emplois prévus</td>
                <td style={styles.tdInput}>
                  cadres <input type="number" style={styles.miniInput} />
                  autres <input type="number" style={styles.miniInput} />
                </td>
              </tr>
              {/* Emplois existants */}
              <tr>
                <td style={styles.tdLabel}>Nombre d'emplois existants</td>
                <td style={styles.tdInput}>
                  cadres <input type="number" style={styles.miniInput} />
                  techniciens <input type="number" style={styles.miniInput} />
                  administratifs{" "}
                  <input type="number" style={styles.miniInput} />
                  autres <input type="number" style={styles.miniInput} />
                </td>
              </tr>
              {/* Emplois des cadres */}
              <tr style={styles.subHeaderRow}>
                <td colSpan="2" style={styles.tdCenter}>
                  emplois des cadres
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>diplôme</td>
                <td style={styles.tdInput}>
                  <textarea style={styles.noBorderTextArea}></textarea>
                </td>
              </tr>
              {/* Emplois saisonniers */}
              <tr style={styles.subHeaderRow}>
                <td colSpan="2" style={styles.tdCenter}>
                  emplois saisonniers
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>nombre</td>
                <td style={styles.tdInput}>
                  <input type="number" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>classification</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>diplômes</td>
                <td style={styles.tdInput}>
                  <textarea style={styles.noBorderTextArea}></textarea>
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: SCHÉMA D’INVESTISSEMENT ET DE FINANCEMENT --- */}
          <h3 style={styles.tableHeader}>
            Schéma d’investissement et de financement
          </h3>
          <table style={styles.mainTable}>
            <thead>
              <tr style={{ backgroundColor: "#F2F2F2" }}>
                <th style={styles.tdLabel}>Investissement</th>
                <th style={styles.tdLabel}>Valeur</th>
                <th style={styles.tdLabel}>Financement</th>
                <th style={styles.tdLabel}>Valeur</th>
              </tr>
            </thead>
            <tbody>
              {[
                { inv: "Terrain", fin: "Capital social" },
                { inv: "Génie civil", fin: "Augmentation du capital" },
                { inv: "Aménagements", fin: "Fonds propres" },
                {
                  inv: "Frais de constitution",
                  fin: "Compte courant des associés",
                },
                { inv: "Equipement importé", fin: "Crédit long terme" },
                { inv: "Equipement local", fin: "Crédit moyen terme" },
                { inv: "Matériel de transport", fin: "Crédit court terme" },
                { inv: "Le bétail", fin: "Crédit leasing" },
                { inv: "Les plantations", fin: "Crédit fournisseur" },
                { inv: "Fonds de roulement", fin: "Crédit foncier" },
                { inv: "Frais d’étude", fin: "Crédit étranger" },
                { inv: "Frais divers", fin: "Autres" },
                { inv: "Total", fin: "total" },
              ].map((item, index) => (
                <tr key={index}>
                  <td style={styles.tdLabel}>{item.inv}</td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdLabel}>{item.fin}</td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* --- SECTION: PRODUCTION --- */}
          <h3 style={styles.tableHeader}>Production prévue</h3>
          <table style={styles.mainTable}>
            <thead>
              <tr style={{ backgroundColor: "#F2F2F2" }}>
                <th style={styles.tdLabel}>Produits/services</th>
                <th style={styles.tdLabel}>Quantité (unité)</th>
                <th style={styles.tdLabel}>superficie</th>
                <th style={styles.tdLabel}>valeur</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i}>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 style={styles.tableHeader}>Production de l’année précédente</h3>
          <table style={styles.mainTable}>
            <thead>
              <tr style={{ backgroundColor: "#F2F2F2" }}>
                <th style={styles.tdLabel}>Produits/services</th>
                <th style={styles.tdLabel}>Quantité (unité)</th>
                <th style={styles.tdLabel}>superficie</th>
                <th style={styles.tdLabel}>valeur</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i}>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* --- SECTION: MATIÈRES PREMIÈRES ET SEMI-FINIS --- */}
          <h3 style={styles.tableHeader}>Matières premières et semi-finis</h3>
          <table style={styles.mainTable}>
            <thead>
              <tr style={{ backgroundColor: "#F2F2F2" }}>
                <th style={styles.tdLabel}>origine</th>
                <th style={styles.tdLabel}>produits</th>
                <th style={styles.tdLabel}>quantité</th>
                <th style={styles.tdLabel}>unité</th>
                <th style={styles.tdLabel}>valeur</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i}>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* --- SECTION: PLANNING ET AUTRES INFORMATIONS --- */}
          <h3 style={styles.tableHeader}>
            planning prévisionnel des réalisations
          </h3>
          <table style={styles.mainTable}>
            <thead>
              <tr>
                <th style={styles.tdLabel}></th>
                <th style={styles.tdLabel}>mois</th>
                <th style={styles.tdLabel}>année</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={styles.tdLabel}>
                  création de l'entreprise ou aug. du capital
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>commande des équipements</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>date d'entrée en activité</td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr style={{ backgroundColor: "#F2F2F2" }}>
                <td
                  colSpan="3"
                  style={{ ...styles.tdLabel, textAlign: "center" }}
                >
                  autres informations sur l'entreprise
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>référence du projet initial</td>
                <td colSpan="2" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>code en douane</td>
                <td colSpan="2" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>N° CNSS</td>
                <td colSpan="2" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
              <tr>
                <td style={styles.tdLabel}>N° du registre de commerce</td>
                <td colSpan="2" style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: MODE DE DÉLIVRANCE DE L'ADD --- */}
          <h3 style={styles.tableHeader}>Mode de délivrance de l’ADD</h3>
          <table style={styles.mainTable}>
            <tbody>
              <tr>
                <td style={styles.tdLabel} style={{ width: "40%" }}>
                  Mode et lieu de délivrance
                </td>
                <td style={styles.tdInput}>
                  <input type="text" style={styles.noBorderInput} />
                </td>
              </tr>
            </tbody>
          </table>
          {/* --- SECTION: LES AVANTAGES SOLLICITÉS --- */}
          <h3 style={styles.tableHeader}>les avantages sollicités</h3>
          <table style={styles.mainTable}>
            <tbody>
              {[
                "prime des secteurs prioritaires",
                "prime des filières économiques",
                "prime des investissements matériels pour la maitrise des nouvelles technologies et l’amélioration de la productivité",
                "prime des investissements immatériels",
                "prime de la recherche et développement",
                "formation des employés qui conduit à la certification des compétences",
                "prime de développement régional",
                "contribution patronale au régime légal de sécurité sociale au titre des salaires versés aux employés tunisiens",
                "prise en charge de l’état d’une part des salaires versés aux employés tunisiens en fonction du niveau d’encadrement",
                "prime de développement durable au titre de la lutte contre la pollution et la protection de l’environnement",
                "participation au capital",
                "crédit foncier agricole",
                "projet d’intérêt national",
              ].map((avantage, index) => (
                <tr key={index}>
                  <td style={styles.tdLabel}>{avantage}</td>
                  <td style={styles.tdInput}>
                    <input type="text" style={styles.noBorderInput} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.section}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Nom et Prénom du Déposant / الإسم واللقب</label>
                <input
                  type="text"
                  name="deposant"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Date du Dépôt / تاريخ الإيداع</label>
                <input
                  type="date"
                  name="dateDepot"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
              <div style={styles.inputGroup}>
                <label>Signature / الإمضاء</label>
                <input
                  type="text"
                  placeholder="Ecrivez votre nom pour signer"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className="page-break"></div>
          {/* --- PARTIE 2: DÉCLARATION DES ÉQUIPEMENTS --- */}
          <section>
            <h1 style={{ textAlign: "center" }}>DÉCLARATION DES ÉQUIPEMENTS</h1>
            {/* --- NOUVELLE PAGE: DÉCLARATION DES ÉQUIPEMENTS --- */}
            <div
              style={{
                marginTop: "100px",
                borderTop: "2px dashed #000",
                paddingTop: "50px",
              }}
            >
              <h1
                style={{
                  textAlign: "center",
                  fontSize: "28px",
                  fontWeight: "bold",
                  marginBottom: "40px",
                }}
              >
                DÉCLARATION DES ÉQUIPEMENTS
              </h1>

              <div style={styles.equipmentHeader}>
                <div style={styles.inputRow}>
                  <span style={styles.label}>- N° Entreprise :</span>
                  <div style={styles.boxContainer}>
                    {[...Array(10)].map((_, i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength="1"
                        style={styles.smallBox}
                      />
                    ))}
                  </div>
                </div>

                <div style={styles.inputRow}>
                  <span style={styles.label}>- N° Projet :</span>
                  <div style={styles.boxContainer}>
                    {[...Array(10)].map((_, i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength="1"
                        style={styles.smallBox}
                      />
                    ))}
                  </div>
                </div>

                <div style={styles.inputRow}>
                  <span style={styles.label}>- Promoteur :</span>
                  <input type="text" style={styles.dottedInput} />
                </div>

                <div style={styles.inputRow}>
                  <span style={styles.label}>- Raison sociale :</span>
                  <input type="text" style={styles.dottedInput} />
                </div>
                {/* --- TABLEAU: LISTE DES ÉQUIPEMENTS --- */}
                <div style={{ marginTop: "30px" }}>
                  <table style={styles.equipmentTable}>
                    <thead>
                      <tr>
                        <th style={styles.thEquip}>
                          Désignation des équipements
                        </th>
                        <th style={styles.thEquip}>Origine (1)</th>
                        <th style={styles.thEquip}>Quantité</th>
                        <th style={styles.thEquip}>Valeur (DT)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...Array(8)].map((_, i) => (
                        <tr key={i}>
                          <td style={styles.tdEquip}>
                            <input type="text" style={styles.noBorderInput} />
                          </td>
                          <td style={styles.tdEquip}>
                            <input type="text" style={styles.noBorderInput} />
                          </td>
                          <td style={styles.tdEquip}>
                            <input type="number" style={styles.noBorderInput} />
                          </td>
                          <td style={styles.tdEquip}>
                            <input type="number" style={styles.noBorderInput} />
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <td
                          colSpan="3"
                          style={{
                            ...styles.tdEquip,
                            textAlign: "right",
                            fontWeight: "bold",
                            paddingRight: "20px",
                          }}
                        >
                          TOTAL
                        </td>
                        <td style={styles.tdEquip}>
                          <input
                            type="text"
                            style={{
                              ...styles.noBorderInput,
                              fontWeight: "bold",
                            }}
                            readOnly/>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>{" "}
          </section>
           <div style={styles.section}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Nom et Prénom du Déposant / الإسم واللقب</label>
                <input
                  type="text"
                  name="deposant"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label>Date du Dépôt / تاريخ الإيداع</label>
                <input
                  type="date"
                  name="dateDepot"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
              <div style={styles.inputGroup}>
                <label>Signature / الإمضاء</label>
                <input
                  type="text"
                  placeholder="Ecrivez votre nom pour signer"
                  style={styles.input}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
    
  );
};

const styles = {
  pageContainer: {
    backgroundColor: "#f0f0f0",
    padding: "40px 0",
    display: "flex",
    justifyContent: "center",
    minHeight: "100vh",
  },
  formCard: {
    backgroundColor: "#fff",
    width: "90%",
    maxWidth: "850px",
    padding: "40px",
    border: "2px solid #000",
    color: "#000",
    fontFamily: "Arial, sans-serif",
  },
  header: { textAlign: "center", marginBottom: "30px" },
  countryName: { fontSize: "18px", fontWeight: "bold" },
  mainTitle: { fontSize: "48px", margin: "10px 0" },
  subTitle: { fontSize: "20px", fontWeight: "normal" },
  lawText: { fontSize: "14px", fontStyle: "italic", marginTop: "10px" },
  obligationsBox: {
    border: "3px double #000",
    padding: "20px",
    position: "relative",
    marginBottom: "30px",
  },
  boxTitle: {
    textAlign: "center",
    marginBottom: "15px",
    textDecoration: "underline",
  },
  list: { fontSize: "13px", lineHeight: "1.6", listStyleType: "dash" },
  form: { marginTop: "20px" },
  row: { display: "flex", gap: "20px", marginBottom: "15px" },
  inputGroup: { display: "flex", flexDirection: "column", flex: 1 },
  input: { padding: "10px", border: "1px solid #000", marginTop: "5px" },
  section: { marginBottom: "20px", padding: "10px", border: "1px solid #ccc" },
  tableHeader: {
    backgroundColor: "#E7E6E6",
    border: "1px solid #000",
    padding: "10px",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "16px",
    margin: "20px 0 0 0",
  },
  mainTable: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "20px",
  },
  tdLabel: {
    border: "1px solid #000",
    padding: "8px",
    width: "30%",
    fontSize: "13px",
    backgroundColor: "#fff",
  },
  tdInput: { border: "1px solid #000", padding: "8px", fontSize: "13px" },
  noBorderInput: {
    width: "100%",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
  },
  miniInput: {
    width: "50px",
    border: "1px solid #000",
    marginRight: "15px",
    marginLeft: "5px",
  },
  subHeaderRow: {
    backgroundColor: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "lowercase",
  },
  tdCenter: {
    border: "1px solid #000",
    padding: "5px",
    textAlign: "center",
  },
  noBorderTextArea: {
    width: "100%",
    border: "none",
    outline: "none",
    minHeight: "60px",
    resize: "none",
    fontFamily: "inherit",
  },
  submitBtn: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "10px 25px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
  signatureSection: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "40px",
    padding: "0 20px",
  },
  signatureBox: {
    width: "45%",
    textAlign: "center",
    border: "1px solid #000",
    padding: "10px",
    minHeight: "120px",
  },
  emptySpace: {
    marginTop: "20px",
    minHeight: "60px",
  },
  equipmentHeader: {
    padding: "0 50px",
    fontFamily: "Arial, sans-serif",
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "25px",
  },
  label: {
    fontSize: "18px",
    fontWeight: "bold",
    width: "180px",
  },
  boxContainer: {
    display: "flex",
    border: "1px solid #000",
  },
  smallBox: {
    width: "30px",
    height: "35px",
    border: "1px solid #000",
    textAlign: "center",
    fontSize: "18px",
    outline: "none",
    backgroundColor: "transparent",
  },
  dottedInput: {
    flex: 1,
    border: "none",
    borderBottom: "2px dotted #000",
    fontSize: "18px",
    outline: "none",
    marginLeft: "10px",
    backgroundColor: "transparent",
  },
  equipmentTable: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    border: "2px solid #000",
  },
  thEquip: {
    border: "1px solid #000",
    padding: "10px",
    backgroundColor: "#f2f2f2",
    fontSize: "14px",
    textAlign: "center",
  },
  tdEquip: {
    border: "1px solid #000",
    padding: "5px",
    height: "30px",
  },
};

export default LiasseUnique;
