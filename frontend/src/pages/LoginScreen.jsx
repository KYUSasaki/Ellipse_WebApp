import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Dices, Sparkles, Eye, EyeOff } from 'lucide-react';
import styles from './LoginScreen.module.css';

const LoginScreen = () => {
    const { login, register, loading } = useAuth();
    const [activeTab, setActiveTab] = useState('login');
    const [verSenha, setVerSenha] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        const email = e.target.email.value.toLowerCase();
        const senha = e.target.password.value;
        await login(email, senha);
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        const formData = {
            usuario: e.target['signup-name'].value,
            email: e.target['signup-email'].value.toLowerCase(),
            senha: e.target['signup-password'].value,
        };
        const result = await register(formData);
        if (result.success) {
            alert('Cadastro realizado! Faça o login para continuar.');
            setActiveTab('login');
        } else {
            alert(`Erro no cadastro: ${result.message}`);
        }
    };

    return (
        <div>
            <div className='titulo'>
                <h1 className='titulo-ellipse'>Ellipse RPG</h1>
            </div>
            <section className={styles['caixa-login-cadastro']}>
                <div className={styles.enunciado}>
                    <h2 className={styles['titulo-login-cadastro']}>Acesso ao sistema</h2>
                    <div className={styles['descricao-login-cadastro']}>Entre ou crie sua conta para começar sua jornada</div>
                </div>
                <div className={styles['mudar-login-cadastro']}>
                    <button
                        type="button"
                        className={activeTab === 'login' ? styles['aba-ativa'] : styles['aba-inativa']}
                        onClick={() => setActiveTab('login')}
                    >
                        Entrar
                    </button>
                    <button
                        type="button"
                        className={activeTab === 'signup' ? styles['aba-ativa'] : styles['aba-inativa']}
                        onClick={() => setActiveTab('signup')}
                    >
                        Cadastrar
                    </button>
                </div>
                <div className={styles['formulario-login-cadastro']}>
                    {activeTab === 'login' ? (
                        <form onSubmit={handleLogin} className={styles.formulario}>
                            <div className={styles['caixas-input']}>
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" name="email" placeholder=' seu@email.com' required className={styles.input} />
                            </div>

                            <div className={styles['caixas-input']}>
                                <label htmlFor="password">Senha</label>
                                <div className={styles['conjunto-senha']}>
                                    <input type={verSenha ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        placeholder='••••••••••'
                                        required
                                        className={styles.input} />
                                    <button
                                        type="button"
                                        className={styles['botao-ver-senha']}
                                        onClick={() => setVerSenha(!verSenha)}
                                    >
                                        {verSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className={styles['botao-acesso']}>
                                {loading ? 'Acessando...' : 'Acessar o sistema'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleSignup} className={styles.formulario}>
                            <div className={styles['caixas-input']}>
                                <label htmlFor="signup-name">Nome de Usuário</label>
                                <input type="text" id="signup-name" name="signup-name" placeholder=' usuário' required className={styles.input} />
                            </div>

                            <div className={styles['caixas-input']}>
                                <label htmlFor="signup-email">Email</label>
                                <input type="email" id="signup-email" name="signup-email" placeholder=' seu@email.com' required className={styles.input} />
                            </div>

                            <div className={styles['caixas-input']}>
                                <label htmlFor="signup-password">Senha</label>
                                <div className={styles['conjunto-senha']}>
                                    <input type={verSenha ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        placeholder='••••••••••'
                                        required
                                        className={styles.input} />
                                    <button
                                        type="button"
                                        className={styles['botao-ver-senha']}
                                        onClick={() => setVerSenha(!verSenha)}
                                    >
                                        {verSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className={styles['botao-acesso']}>
                                {loading ? 'Cadastrando...' : 'Criar conta'}
                            </button>
                        </form>
                    )}
                </div>
            </section>
            <section className={styles['grupo-caracteristicas']}>
                <div className={styles.caracteristicas}>
                    <img className={styles['imagem-caracteristica']} src="/pessoas.png" alt="pessoas" />
                    <h2 className={styles['titulo-caracteristica']}>Mesas colaborativas</h2>
                    <div className={styles['descricao-caracteristica']}>Jogue com amigos ou mestre pelo mundo</div>
                </div>
                <div className={styles.caracteristicas}>
                    <img className={styles['imagem-caracteristica']} src="/ia.png" alt="ia" />
                    <h2 className={styles['titulo-caracteristica']}>IA Assistente</h2>
                    <div className={styles['descricao-caracteristica']}>
                        Assistente responde dúvidas de regras instantaneamente
                    </div>
                </div>
                <div className={styles.caracteristicas}>
                    <img className={styles['imagem-caracteristica']} src="efeito-sonoro.png" alt="som" />
                    <h2 className={styles['titulo-caracteristica']}>Efeitos Sonoros</h2>
                    <div className={styles['descricao-caracteristica']}>
                        Crie uma melhor imersão com efeitos sonoros únicos para suas mesas
                    </div>
                </div>
            </section>
        </div>

    );
};

export default LoginScreen;

