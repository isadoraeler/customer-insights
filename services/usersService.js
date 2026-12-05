import firebase from '../firebase';

export const usersService = {
  async cadastrar({ nome, email, senha }) {
    const credencial = await firebase
      .auth()
      .createUserWithEmailAndPassword(email.trim().toLowerCase(), senha);

    try {
      await credencial.user.updateProfile({
        displayName: nome.trim(),
      });

      await credencial.user.sendEmailVerification();

      return {
        id: credencial.user.uid,
        nome: credencial.user.displayName,
        email: credencial.user.email,
      };
    } finally {
      await firebase.auth().signOut();
    }
  },

  async entrar(email, senha) {
    const credencial = await firebase
      .auth()
      .signInWithEmailAndPassword(email.trim().toLowerCase(), senha);

    if (!credencial.user.emailVerified) {
      await firebase.auth().signOut();

      const erro = new Error('Email not verified');
      erro.code = 'auth/email-not-verified';
      throw erro;
    }

    return {
      id: credencial.user.uid,
      nome: credencial.user.displayName,
      email: credencial.user.email,
    };
  },

  async sair() {
    await firebase.auth().signOut();
  },

  async redefinirSenha(email) {
    await firebase.auth().sendPasswordResetEmail(email.trim().toLowerCase());
  },

  async reenviarConfirmacao(email, senha) {
    const credencial = await firebase
      .auth()
      .signInWithEmailAndPassword(email.trim().toLowerCase(), senha);

    try {
      await credencial.user.sendEmailVerification();
    } finally {
      await firebase.auth().signOut();
    }
  },
};
