import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyCampaigns } from '../services/campaignService';
import { Plus, Sparkles, Users, Scroll, Crown, Swords, LogOut } from 'lucide-react';

const DashboardScreen = () => {
    const { user, logout } = useAuth();
    const [myTables, setMyTables] = useState([]);
    const [masterTables, setMasterTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('playing');

    useEffect(() => {
        const fetchCampaigns = async () => {
            setLoading(true);
            const result = await getMyCampaigns();
            if (result.success) {
                const playing = result.data.filter(c => c.mestre_id !== user.id);
                const mastering = result.data.filter(c => c.mestre_id === user.id);
                setMyTables(playing);
                setMasterTables(mastering);
            } else {
                setError(result.message || "Não foi possível carregar as mesas.");
            }
            setLoading(false);
        };

        if (user) {
            fetchCampaigns();
        }
    }, [user]);

    const renderTableCard = (table) => (
        <div key={table.id} className="bg-card border rounded-lg shadow-sm hover:border-primary/50 transition-all flex flex-col">
            <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                        <h3 className="text-xl font-serif flex items-center gap-2">
                            {table.mestre_id === user.id && <Crown className="w-5 h-5 text-amber-500" />}
                            {table.nome}
                        </h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <Scroll className="w-4 h-4" />
                            {table.sistema_rpg_nome}
                        </p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary">
                        Ativa
                    </span>
                </div>
            </div>
            <div className="p-4 space-y-3 flex-grow">
                <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span>(Em breve) 3/5 jogadores</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary font-medium">
                    <Swords className="w-4 h-4" />
                    <span>Próxima sessão: (Em breve)</span>
                </div>
            </div>
            <div className="p-4 pt-0 border-t mt-auto">
                 <button className="w-full mt-4 p-2 text-white rounded-md" style={{ background: 'var(--gradient-primary)' }}>
                    {table.mestre_id === user.id ? "Mestrar" : "Entrar na Mesa"}
                </button>
            </div>
        </div>
    );
    
    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Sparkles className="w-8 h-8 text-secondary" />
                        <h1 className="text-2xl md:text-3xl font-serif" style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            ELLIPSE RPG
                        </h1>
                    </div>
                    <button onClick={logout} className="p-2 rounded-md hover:bg-muted">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-serif mb-2">Suas Mesas de Jogo</h2>
                        <p className="text-muted-foreground">Gerencie suas aventuras e prepare-se para a próxima sessão.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 text-white rounded-md" style={{ background: 'var(--gradient-primary)' }}>
                        <Plus className="w-4 h-4" />
                        Criar Nova Mesa
                    </button>
                </div>

                <div className="grid grid-cols-2 bg-muted p-1 rounded-lg mb-8 max-w-sm">
                    <button onClick={() => setActiveTab('playing')} className={`w-full p-2 rounded-md transition-all ${activeTab === 'playing' ? 'text-white' : ''}`} style={activeTab === 'playing' ? { background: 'var(--gradient-primary)' } : {}}>Jogando</button>
                    <button onClick={() => setActiveTab('mastering')} className={`w-full p-2 rounded-md transition-all ${activeTab === 'mastering' ? 'text-white' : ''}`} style={activeTab === 'mastering' ? { background: 'var(--gradient-primary)' } : {}}>Mestrando</button>
                </div>

                {loading && <p>Carregando mesas...</p>}
                {error && <p className="text-destructive">{error}</p>}
                
                {!loading && !error && (
                    <>
                        {activeTab === 'playing' && (
                            myTables.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {myTables.map(renderTableCard)}
                                </div>
                            ) : (<p className="text-muted-foreground">Você ainda não está jogando em nenhuma mesa.</p>)
                        )}
                        {activeTab === 'mastering' && (
                            masterTables.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {masterTables.map(renderTableCard)}
                                </div>
                            ) : (<p className="text-muted-foreground">Você ainda não mestra nenhuma mesa. Que tal criar uma?</p>)
                        )}
                    </>
                )}
            </main>
        </div>
    );
};

export default DashboardScreen;

