// Yoelmis M. Espiritusanto Cedano
// Matricula: 2023-1817

import React, { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonItem, IonLabel, IonButton, IonList } from '@ionic/react';
import './Calculo.css';

const Calculo: React.FC = () => {
  const [n1, setN1] = useState<string>('');
  const [n2, setN2] = useState<string>('');
  const [n3, setN3] = useState<string>('');
  const [mayor, setMayor] = useState<number | null>(null);
  const [menor, setMenor] = useState<number | null>(null);
  const [promedio, setPromedio] = useState<number | null>(null);

    const calcular = () => {
        const nums = [parseFloat(n1), parseFloat(n2), parseFloat(n3)];
        if (nums.some(x => isNaN(x))) {
            setMayor(null);
            setMenor(null);
            setPromedio(null);
            return;
        }
        const max = Math.max(...nums);
        const min = Math.min(...nums);
        const avg = nums.reduce((a, b) => a + b, 0) / 3;
        setMayor(max);
        setMenor(min);
        setPromedio (parseFloat(avg.toFixed(2)));
    };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Cálculos de numeros</IonTitle>
        </IonToolbar>
      </IonHeader>
    
        <IonContent className="calculo-content">
        <div className="calculo-container">

            <div className="input-container">
                <IonItem className="input-item">
                    <IonLabel position="floating">Número 1</IonLabel>
                    <IonInput value={n1} onIonChange={e => setN1(e.detail.value ?? '')} type="number" />
                </IonItem>

                <IonItem className="input-item">
                    <IonLabel position="floating">Número 2</IonLabel>
                    <IonInput value={n2} onIonChange={e => setN2(e.detail.value ?? '')} type="number" />
                </IonItem>

                <IonItem className="input-item">
                    <IonLabel position="floating">Número 3</IonLabel>
                    <IonInput value={n3} onIonChange={e => setN3(e.detail.value ?? '')} type="number" />
                </IonItem>
                </div>

                <IonButton expand="block" onClick={calcular} className="calculo-button">
                    Calcular
                </IonButton>

                <div className="results-container">
                    <IonList className="results-list">
                        <div className="result-item">
                            <span className='result-label'>Mayor:</span>
                            <span className='result-value'>{mayor !== null ? mayor : '--'}</span>
                        </div>
                        <div className="result-item">
                            <span className='result-label'>Menor:</span>
                            <span className='result-value'>{menor !== null ? menor : '--'}</span>
                        </div>
                        <div className="result-item">
                            <span className='result-label'>Promedio:</span>
                            <span className='result-value'>{promedio !== null ? promedio : '--'}</span>
                        </div>
                    </IonList>
                </div>

            </div>
        </IonContent>
    </IonPage>
  );
}

export default Calculo;