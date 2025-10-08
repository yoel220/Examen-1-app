// Yoelmis M. Espiritusanto Cedano
// Matricula: 2023-1817

import React, { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonItem, IonLabel, IonButton, IonList } from '@ionic/react';
import './Tabla.css';

const Tabla: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    const n = parseInt(numero);
    if (isNaN(n)) {
      setTabla([]);
      return;
    }
    const resultado: string[] = [];
    for (let i = 1; i <= 14; i++) {
      resultado.push(`${n} x ${i} = ${n * i}`);
    }
    setTabla(resultado);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="tabla-content">
        <div className="tabla-container">
          
          <div className="input-section">
            <IonItem className="tabla-input">
              <IonLabel position="floating">Ingresa un numero</IonLabel>
              <IonInput value={numero} onIonChange={e => setNumero(e.detail.value ?? '')} type="number" />
            </IonItem>

            <IonButton expand="block" onClick={generarTabla} className="tabla-button">
              Generar Tabla
            </IonButton>
          </div>

          <div className="results-section">
            <IonList className="tabla-list">
              {tabla.map((linea, idx) => (
                <div key={idx} className="tabla-item">
                  {linea}
                </div>
              ))}
            </IonList>
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tabla;