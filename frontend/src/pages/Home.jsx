import React from 'react';
import styles from './Home.module.css';

const Home = () => {
    return (
        <div className={styles['home-container']}>
            <header className={styles.header}>
                <div className={styles['header-logo']}>
                    <img className={styles['imagem-logo']} src="/logo-ellipse.png" alt="logo-ellipse" />
                </div>
                <div className={styles['header-nav']}>
                    <nav>
                        <ul className={styles['nav-list']}>
                            <li className={styles['nav-item']}><a className={styles['nav-mesas']} href="#mesas">Mesas</a></li>
                            <li className={styles['nav-item']}><a className={styles['nav-pagina-inicial']} href="#home">Página Inicial</a></li>
                            <li className={styles['nav-item']}><a className={styles['nav-login']} href="/login">Assinar</a></li>
                        </ul>
                    </nav>
                </div>
                <div className={styles['header-notificacao-entrar']}>
                    <img className={styles['notificacao']} src="/notificacao.png" alt="Notificações" />
                    <button className={styles['botao-entrar']}>Entrar</button>
                </div>
            </header>

            <main className={styles['main-content']}>
                <section className={styles['hero-section']}>
                    <div className={styles['hero-text']}>
                        <h2 className={styles['hero-title']}>ELLIPSE RPG</h2>
                        <p className={styles['hero-subtitle']}>Onde a magia encontra a tecnologia</p>
                        <button className={styles['cta-button']}>Cadastre-se</button>
                    </div>
                </section>

                <section id="mesas" className={styles['section-mesas']}>
                    <div className={styles['container-mesas']}>
                        <div className={styles['mesas']}>
                            <h2 className={styles['mesas-titulo']}>Sua jornada épica começa aqui! </h2>
                            <div className={styles['mesas-texto']}>Encontre as melhores mesas de RPG de mesa, conecte-se com jogadores </div>
                            <div className={styles['mesas-texto']}>apaixonados e agende suas próximas aventuras, tudo em um só lugar. </div>
                            <br />
                            <div className={styles['mesas-texto']}>Nossa plataforma torna o processo simples, rápido e intuitivo, feito sob</div>
                            <div className={styles['mesas-texto']}>medida para você mergulhar em mundos fantásticos.</div>
                            <button id='botao-mesas' className={styles['mesas-botao']}>Jogue agora!</button>
                        </div>
                    </div>
                </section>
                <section className={styles['section-oraculo']}>
                    <div className={styles['container-oraculo']}>
                        <div className={styles['oraculo']}>
                            <div className={styles['conjunto-imagem-titulo']}>
                                <img className={styles['imagem-oraculo']} src="/oraculo-roxo.png" alt="" />
                                <div className={styles['conjunto-texto']}>
                                    <h2 className={styles['titulo-oraculo']}>Oráculo</h2>
                                    <div className={styles['subtitulo-oraculo']}>Seu mestre de bolso, disponível  24/7 para que o jogo nunca pare.</div>
                                </div>
                            </div>
                            <br />
                            <div className={styles['texto-oraculo']}>Tem dúvidas sobre regras, itens ou criação de personagens? </div>
                            <br />
                            <div className={styles['texto-oraculo']}>Pergunte ao Oráculo, nossa IA especialista em RPG. Receba respostas instantâneas e</div>
                            <div className={styles['texto-oraculo']}>precisas sem precisar pausar sua aventura para pesquisar em livros.</div>
                        </div>
                    </div>
                </section>
                <section id="forms" className={styles['section-forms']}>
                    <div className={styles['container-forms']}>
                        <div className={styles['forms']}>
                            <h2 className={styles['forms-titulo']}>Estamos sempre aprimorando</h2>
                            <div className={styles['forms-texto']}> Envie sua sugestão de melhoria</div>
                            <form className={styles['formulario']}>
                                <div className={styles['form-grupo']}>
                                    <label htmlFor="nome" className={styles['forms-texto']}>Nome</label>
                                    <input
                                        type="text"
                                        id="nome"
                                        name="nome"
                                        className={styles['form-input']}
                                    />
                                </div>
                                <div className={styles['form-grupo']}>
                                    <label htmlFor="email" className={styles['forms-texto']}>Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className={styles['form-input']}
                                    />
                                </div>
                                <div className={styles['form-grupo']}>
                                    <label htmlFor="sugestao" className={styles['forms-texto']}>Sugestão</label>
                                    <textarea
                                        id="sugestao"
                                        name="sugestao"
                                        rows="6"
                                        className={styles['form-text-area']}
                                    ></textarea>
                                </div>
                                <div className={styles['form-grupo']}>
                                    <label></label>
                                    <button id='botao-forms' className={styles['forms-botao']}>Enviar</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer className={styles.footer}>
                <p>&copy; 2025 MeuProjeto. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}

export default Home;