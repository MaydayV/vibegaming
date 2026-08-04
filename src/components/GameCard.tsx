import { Game } from '@/content/games';
import { Link } from '@/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Play } from 'lucide-react';

export default function GameCard({ game }: { game: Game }) {
    const t = useTranslations('games');
    const locale = useLocale();

    return (
        <div className="game-card group relative glass-panel rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
            {/* Flowing Gradient Border Effect */}
            <div className="flow-border absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent animate-flow-horizontal"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/30 to-transparent animate-flow-vertical"></div>
            </div>

            {/* Outer glow layer */}
            <div className="card-glow absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>

            {/* Inner content wrapper */}
            <div className="relative z-10 flex flex-col h-full">
            {/* Cover Image - 16:9 Aspect Ratio */}
            <div className="relative w-full aspect-video bg-black/50 overflow-hidden">
                {game.cover ? (
                    <Image
                        src={game.cover}
                        alt={game.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white/10">
                        <Play size={48} />
                    </div>
                )}

                {/* Featured Ribbon */}
                {game.featured && (
                    <div className="absolute top-3 right-3 z-10">
                        <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black bg-neon-pink rounded shadow-[0_0_10px_rgba(255,43,214,0.6)]">
                            {t('featured')}
                        </span>
                    </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <Link
                        href={game.url}
                        target="_blank"
                        className="flex items-center gap-2 px-6 py-2 rounded-full border border-neon-cyan text-neon-cyan font-bold hover:bg-neon-cyan hover:text-black transition-colors shadow-[0_0_15px_rgba(0,245,255,0.4)]"
                    >
                        <Play size={18} fill="currentColor" />
                        {t('play')}
                    </Link>
                </div>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-grow">
                <div className="mb-2">
                    <Link href={game.url} target="_blank" className="hover:text-neon-cyan transition-colors">
                        <h3 className="text-lg font-bold text-white group-hover:text-neon-cyan transition-colors truncate">
                            {game.title}
                        </h3>
                    </Link>
                </div>

                <p className="text-sm text-gray-400 line-clamp-2 min-h-[40px] mb-4 flex-grow">
                    {/* @ts-expect-error Dynamic locale key access */}
                    {game.tagline[localeCode] || game.tagline.en}
                </p>

                <div className="mt-auto pt-3 border-t border-white/5 flex flex-row items-center justify-between sm:flex-col sm:items-start sm:gap-3">
                    {/* Tags Row */}
                    <div className="flex flex-wrap gap-2">
                        {game.tags.slice(0, 3).map((tag, index) => (
                            <span
                                key={tag}
                                className="game-tag text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded border border-white/5 text-gray-400 group-hover:border-neon-cyan/30 group-hover:text-neon-cyan/80 transition-all duration-300"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Author Row */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 sm:w-full sm:justify-between">
                        <div className="flex items-center gap-1.5">
                            <span>{t('by')}</span>
                            <span className="text-neon-purple font-medium">{game.author}</span>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
}
