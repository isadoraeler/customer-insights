import React from 'react';
import firebase, { authPersistenceReady } from '../firebase';

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [usuarioLogado, setUsuarioLogado] = React.useState(null);
  const [carregandoAuth, setCarregandoAuth] = React.useState(true);

  React.useEffect(() => {
    let ativo = true;
    let cancelarObservacao = () => {};

    authPersistenceReady.then(() => {
      if (!ativo) return;

      cancelarObservacao = firebase.auth().onAuthStateChanged(
        (usuarioFirebase) => {
          if (!ativo) return;

          if (usuarioFirebase?.emailVerified) {
            setUsuarioLogado({
              id: usuarioFirebase.uid,
              nome: usuarioFirebase.displayName,
              email: usuarioFirebase.email,
            });
          } else {
            setUsuarioLogado(null);
          }

          setCarregandoAuth(false);
        },
        (erro) => {
          console.log('Não foi possível recuperar a sessão:', erro);

          if (ativo) {
            setUsuarioLogado(null);
            setCarregandoAuth(false);
          }
        }
      );
    });

    return () => {
      ativo = false;
      cancelarObservacao();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ usuarioLogado, setUsuarioLogado, carregandoAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return React.useContext(AuthContext);
}