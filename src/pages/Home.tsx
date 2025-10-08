// Yoelmis M. Espiritusanto Cedano
// Matricula: 2023-1817

import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonImg } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Presentacion</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="home-content">
        <div className="home-container">
          

          <div className="photo-container">
            <img 
              src="/yo.jpeg"
              className="profile-photo"
              alt="Yoelmis Cedano"
            />
          </div>
          

          <div className="info-container">
            <h1 className="name">Yoelmis M. Espiritusanto Cedano</h1>
            <p className="matricula">Matricula: 2023-1817</p>
          </div>


          <div className="buttons-container">
            <IonButton 
              expand="block" 
              routerLink="/tabla" 
              className="nav-button primary"
            >
              Ir a Tabla de Multiplicar
            </IonButton>

            <IonButton 
              expand="block" 
              routerLink="/calculo" 
              className="nav-button secondary"
            >
              Ir a Cálculos
            </IonButton>
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;

