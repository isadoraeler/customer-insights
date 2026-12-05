import React from 'react';
import { useAuth } from './AuthContext';
import { customersService } from '../services/customersService';
import { purchasesService } from '../services/purchasesService';

const CustomersContext = React.createContext(null);

export function CustomersProvider({ children }) {
  const { usuarioLogado } = useAuth();
  const uid = usuarioLogado?.id;

  const [clientes, setClientes] = React.useState([]);
  const [compras, setCompras] = React.useState([]);
  const [carregando, setCarregando] = React.useState(true);
  const [erro, setErro] = React.useState(false);

  const recarregar = React.useCallback(async () => {
    if (!uid) {
      setErro(true);
      setCarregando(false);
      return;
    }

    try {
      setCarregando(true);
      setErro(false);

      // As compras são só lidas aqui (servem para calcular segmento e total gasto).
      const [listaClientes, listaCompras] = await Promise.all([
        customersService.listar(uid),
        purchasesService.listar(uid),
      ]);

      setClientes(listaClientes);
      setCompras(listaCompras);
    } catch (e) {
      console.log('Erro ao carregar clientes:', e);
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }, [uid]);

  return (
    <CustomersContext.Provider
      value={{ clientes, compras, carregando, erro, recarregar }}>
      {children}
    </CustomersContext.Provider>
  );
}

export function useCustomers() {
  return React.useContext(CustomersContext);
}
