import React from 'react';

function About() {
  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">À propos de FIFA Manager</h1>
      </div>

      <div className="about-card">
        <p>
          <strong>FIFA Manager</strong> est une application web développée avec React 18 et Redux classique pour centraliser la gestion des compétitions de football.
        </p>
        <p>
          Elle permet aux administrateurs de gérer les championnats (leagues), les clubs participants, les effectifs de joueurs ainsi que le calendrier et les résultats des matchs.
        </p>
        <p>
          Toutes les données sont gérées côté client à travers un store Redux structuré en plusieurs réducteurs combinés (<code>combineReducers</code>) avec les middlewares <code>redux-thunk</code> et <code>loggerMiddleware</code>.
        </p>
      </div>
    </div>
  );
}

export default About;
