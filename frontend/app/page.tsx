'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import LandingBody from '@/components/landing/LandingBody';
import { INDUSTRY_LIST } from '@/lib/industries';

// ════════════════════════════════════════════════════════════════════════════════════
// COMMENTED OUT: Plus Sign Pattern with Sweeping Highlight Animation
// ════════════════════════════════════════════════════════════════════════════════════
// This animation displayed a grid of + signs with a horizontal sweeping light effect
// that illuminated the signs as it moved across. Kept for reference if needed.
/*
function AnimatedBackground() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!canvasRef.current) return;

		const canvas = canvasRef.current;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		// Set canvas size
		const setCanvasSize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		setCanvasSize();

		// Animation loop
		let animationId: number;
		let time = 0;

		const animate = () => {
			animationId = requestAnimationFrame(animate);

			// Clear canvas
			ctx.fillStyle = 'rgba(15, 23, 42, 1)';
			ctx.fillRect(0, 0, canvas.width, canvas.height);

			// Draw + signs pattern
			const gridSize = 160;
			const plusSize = 12;
			const baseOpacity = 0.15;

			ctx.strokeStyle = `rgba(100, 116, 139, ${baseOpacity})`;
			ctx.lineWidth = 2.5;

			// Draw + signs at grid intersections
			for (let x = 0; x < canvas.width; x += gridSize) {
				for (let y = 0; y < canvas.height; y += gridSize) {
					ctx.beginPath();
					ctx.moveTo(x - plusSize, y);
					ctx.lineTo(x + plusSize, y);
					ctx.stroke();

					ctx.beginPath();
					ctx.moveTo(x, y - plusSize);
					ctx.lineTo(x, y + plusSize);
					ctx.stroke();
				}
			}

			// Sweeping light effect
			const sweepWidth = canvas.width * 0.25;
			const sweepPos = (time) % (canvas.width + sweepWidth);
			const sweepX = sweepPos - sweepWidth;

			for (let x = 0; x < canvas.width; x += gridSize) {
				for (let y = 0; y < canvas.height; y += gridSize) {
					const distFromSweep = Math.abs(x - sweepX - sweepWidth / 2);
					const sweepIntensity = Math.max(0, 1 - distFromSweep / (sweepWidth / 2));

					if (sweepIntensity > 0.01) {
						const glowAlpha = sweepIntensity * 0.6;
						const glowRadius = 20;
						const grad = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
						grad.addColorStop(0, `rgba(255, 255, 255, ${glowAlpha * 0.8})`);
						grad.addColorStop(0.5, `rgba(255, 255, 255, ${glowAlpha * 0.3})`);
						grad.addColorStop(1, `rgba(255, 255, 255, 0)`);

						ctx.fillStyle = grad;
						ctx.fillRect(x - glowRadius, y - glowRadius, glowRadius * 2, glowRadius * 2);

						ctx.strokeStyle = `rgba(255, 255, 200, ${sweepIntensity * 0.4})`;
						ctx.lineWidth = 2.5;

						ctx.beginPath();
						ctx.moveTo(x - plusSize, y);
						ctx.lineTo(x + plusSize, y);
						ctx.stroke();

						ctx.beginPath();
						ctx.moveTo(x, y - plusSize);
						ctx.lineTo(x, y + plusSize);
						ctx.stroke();
					}
				}
			}

			time++;
		};

		animate();

		const handleResize = () => {
			setCanvasSize();
		};

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			cancelAnimationFrame(animationId);
		};
	}, []);

	return <canvas ref={canvasRef} className="absolute inset-0" />;
}
*/
// ════════════════════════════════════════════════════════════════════════════════════

// Dots and Lines Network Animation - Appearing and disappearing network clusters
function AnimatedBackground() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!canvasRef.current) return;

		const canvas = canvasRef.current;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const setCanvasSize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		setCanvasSize();

		let animationId: number;
		let time = 0;

		// Define network clusters
		interface Dot {
			x: number;
			y: number;
			baseOpacity: number;
			id: string;
		}

		interface Cluster {
			dots: Dot[];
			lines: Array<{ from: number; to: number }>;
			startTime: number;
			duration: number;
			x: number;
			y: number;
			globalAlpha: number;
		}

		const clusters: Cluster[] = [];

		// Create a new cluster
		const createCluster = () => {
			const numDots = Math.random() < 0.4 ? 5 : 6; // Increased from 3-4 to 5-6
			const clusterX = Math.random() * canvas.width;
			const clusterY = Math.random() * canvas.height;
			const spacing = 50 + Math.random() * 50; // Adjusted spacing

			const dots: Dot[] = [];
			for (let i = 0; i < numDots; i++) {
				dots.push({
					x: clusterX + (Math.random() - 0.5) * spacing * 2.5,
					y: clusterY + (Math.random() - 0.5) * spacing * 2.5,
					baseOpacity: 0.6 + Math.random() * 0.3,
					id: `${clusterX}-${clusterY}-${i}`,
				});
			}

			// Create more connections - increased lines
			const lines: Array<{ from: number; to: number }> = [];
			for (let i = 0; i < numDots; i++) {
				const connectionCount = Math.floor(Math.random() * 3) + 2; // Increased from 1-2 to 2-3 connections per dot
				for (let j = 0; j < connectionCount; j++) {
					const targetIndex = Math.floor(Math.random() * numDots);
					if (targetIndex !== i && !lines.some(l => (l.from === i && l.to === targetIndex) || (l.from === targetIndex && l.to === i))) {
						lines.push({ from: i, to: targetIndex });
					}
				}
			}

			clusters.push({
				dots,
				lines,
				startTime: time,
				duration: 500 + Math.random() * 400, // Decreased from 800-1400 to 500-900 milliseconds
				x: clusterX,
				y: clusterY,
				globalAlpha: 0,
			});
		};

		// Spawn initial clusters
		for (let i = 0; i < 4; i++) { // Increased initial spawn from 3 to 4
			createCluster();
		}

		const animate = () => {
			animationId = requestAnimationFrame(animate);

			// Clear canvas
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			// Update and draw clusters
			for (let i = clusters.length - 1; i >= 0; i--) {
				const cluster = clusters[i];
				const elapsed = time - cluster.startTime;
				const progress = elapsed / cluster.duration;

				if (progress > 1) {
					// Remove finished cluster
					clusters.splice(i, 1);
					continue;
				}

				// Calculate opacity based on lifecycle
				// Fade in first 15%, stay visible in middle 70%, fade out last 15%
				let alpha: number;
				if (progress < 0.15) {
					alpha = progress / 0.15; // Fade in faster
				} else if (progress > 0.85) {
					alpha = 1 - (progress - 0.85) / 0.15; // Fade out faster
				} else {
					alpha = 1;
				}

				// Pulse effect
				const pulsePhase = (elapsed % 400) / 400;
				const pulseAmount = Math.sin(pulsePhase * Math.PI * 2) * 0.15;
				alpha = Math.max(0.2, alpha * (0.85 + pulseAmount));

				cluster.globalAlpha = alpha;

				// Draw lines
				ctx.strokeStyle = `rgba(100, 116, 139, ${alpha * 0.4})`;
				ctx.lineWidth = 1;

				cluster.lines.forEach(line => {
					const fromDot = cluster.dots[line.from];
					const toDot = cluster.dots[line.to];

					ctx.beginPath();
					ctx.moveTo(fromDot.x, fromDot.y);
					ctx.lineTo(toDot.x, toDot.y);
					ctx.stroke();
				});

				// Draw dots
				cluster.dots.forEach(dot => {
					const dotAlpha = alpha * dot.baseOpacity;

					// Dot glow
					const gradient = ctx.createRadialGradient(
						dot.x,
						dot.y,
						0,
						dot.x,
						dot.y,
						8
					);
					gradient.addColorStop(0, `rgba(100, 116, 139, ${dotAlpha * 0.8})`);
					gradient.addColorStop(1, `rgba(100, 116, 139, 0)`);

					ctx.fillStyle = gradient;
					ctx.fillRect(dot.x - 8, dot.y - 8, 16, 16);

					// Solid dot center
					ctx.fillStyle = `rgba(148, 163, 184, ${dotAlpha})`;
					ctx.beginPath();
					ctx.arc(dot.x, dot.y, 2.5, 0, Math.PI * 2);
					ctx.fill();
				});
			}

			// Spawn new clusters periodically
			if (Math.random() < 0.035 && clusters.length < 8) { // Increased spawn chance from 0.02 to 0.035, max from 6 to 8
				createCluster();
			}

			time++;
		};

		animate();

		const handleResize = () => {
			setCanvasSize();
		};

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			cancelAnimationFrame(animationId);
		};
	}, []);

	return <canvas ref={canvasRef} className="absolute inset-0" />;
}

const plans = [
	{
		name: 'Free',
		price: '₹0',
		period: 'forever',
		desc: 'Perfect for small institutions getting started.',
		features: [
			'Up to 50 assets',
			'Up to 5 users',
			'Asset tracking, templates & import',
			'QR codes & public asset pages',
			'Issue reporting & tracking',
			'Locations & departments',
			'Maintenance',
			'Report Studio',
		],
		highlight: false,
	},
	{
		name: 'Pro',
		price: '₹1,499',
		period: 'per month',
		// Annual ₹15,099 vs ₹1,499 × 12 = ₹17,988 → save 16%
		annualPrice: '₹15,099',
		annualCompare: '₹17,988',
		savePercent: 16,
		desc: 'For growing organisations that need more control.',
		features: [
			'Everything in Free',
			'Up to 200 assets',
			'Up to 10 users',
			'Business Partners',
			'KPIs & Metrics',
			'Depreciation',
			'Budgets & Procurement',
			'Insights',
		],
		highlight: true,
	},
	{
		name: 'Premium',
		price: '₹3,499',
		period: 'per month',
		// Annual ₹35,499 vs ₹3,499 × 12 = ₹41,988 → save 15%
		annualPrice: '₹35,499',
		annualCompare: '₹41,988',
		savePercent: 15,
		desc: 'For large institutions with more needs.',
		features: [
			'Everything in Pro',
			'Up to 1000 assets',
			'Up to 20 users',
			'Priority support',
			'Advanced features coming soon',
		],
		highlight: false,
	},
];

export default function HomePage() {
	return (
		<main
			className="min-h-screen bg-gray-950 flex flex-col relative overflow-hidden"
			style={{ fontFamily: 'var(--font-manrope, Manrope, sans-serif)' }}
		>
		{/* Ambient blobs */}
		<div className="absolute top-[-180px] left-[-180px] w-[500px] h-[500px] rounded-full bg-gray-700/20 blur-[140px] pointer-events-none" />
		<div className="absolute top-[40%] right-[-200px] w-[460px] h-[460px] rounded-full bg-gray-600/10 blur-[120px] pointer-events-none" />

		{/* Three.js Animated Background */}
		<div className="absolute inset-0 top-0 h-[800px] opacity-40 pointer-events-none">
			<AnimatedBackground />
		</div>

			{/* ── Nav ── */}
			<header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<img src="/favicon.svg" alt="resolve logo" className="h-12 w-12 -mr-2" />
					<span className="text-gray-100 font-extrabold text-2xl tracking-tight">resolve</span>
				</div>
				<div className="flex items-center gap-3">
					<Link href="/login" className="text-sm text-gray-400 hover:text-gray-100 transition-colors no-underline font-medium">Sign in</Link>
					<Link href="/signup" className="text-sm bg-gray-100 text-gray-950 px-4 py-2 rounded-lg font-bold hover:bg-white transition-all no-underline">Sign up</Link>
				</div>
			</header>

			{/* ── Giant faded wordmark ── */}
			<div className="relative z-10 w-full flex justify-center overflow-hidden" style={{ height: '210px', marginBottom: '-150px', marginTop: '80px' }}>
				<span
					className="select-none font-extrabold tracking-tighter text-gray-800 leading-none"
					style={{
						fontSize: 'clamp(140px, 24vw, 280px)',
						WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
						maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
						lineHeight: 1,
					}}
				>
					resolve
				</span>
			</div>

			{/* ── Landing content (below wordmark) ── */}
			<LandingBody />

			{/* ── Pricing ── */}
			<section id="pricing" className="scroll-mt-20 relative z-10 w-full py-24 px-6 border-t border-gray-800/60">
				<div className="absolute inset-0 pointer-events-none">
					<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-gray-800/10 blur-[100px]" />
				</div>
				<div className="relative max-w-5xl mx-auto">
					<div className="text-center mb-14">
						<span className="mb-6 inline-flex items-center px-4 py-1.5 rounded-full bg-gray-800/70 border border-gray-700/60 text-xs font-semibold text-gray-400 tracking-widest uppercase backdrop-blur-sm">
					PRICING
				</span>
						<h2 className="text-4xl font-extrabold text-gray-100 mt-3 tracking-tight">
							Simple, transparent pricing
						</h2>
						<p className="text-gray-500 mt-3 max-w-md mx-auto text-base">
							Start free. Scale when you&apos;re ready.
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
						{plans.map(
							({ name, price, period, annualPrice, annualCompare, savePercent, desc, features: planFeatures, highlight }) => (
								<div
									key={name}
									className={`relative rounded-2xl border p-7 flex flex-col backdrop-blur-md transition-all
                ${highlight
										? 'border-gray-500/70 bg-gray-800/70 shadow-2xl scale-[1.02]'
										: 'border-gray-700/50 bg-gray-900/50 hover:border-gray-600/60 hover:bg-gray-800/40'
									}`}
								>
									{highlight && (
										<span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gray-200 text-gray-900 text-xs font-bold rounded-full">
											Most popular
										</span>
									)}
									<div className="mb-6">
										<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
											{name}
										</p>
										<div className="flex items-end gap-1 mb-1">
											<span className="text-4xl font-extrabold text-gray-100">
												{price}
											</span>
											{period && (
												<span className="text-sm text-gray-500 mb-1">
													/ {period}
												</span>
											)}
										</div>
										{annualPrice && annualCompare && savePercent ? (
											<p className="text-sm text-gray-400 mt-2 mb-3">
												<span className="line-through text-gray-600 mr-1.5">{annualCompare}</span>
												<span className="font-semibold text-gray-200">{annualPrice}</span>
												<span className="text-gray-500"> / year</span>
												<span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30">
													Save {savePercent}%
												</span>
											</p>
										) : (
											<div className="h-8 mb-3" aria-hidden />
										)}
										<p className="text-sm text-gray-500">{desc}</p>
									</div>
									<ul className="space-y-2 flex-1">
										{planFeatures.map(f => (
											<li key={f} className="flex items-start gap-2 text-sm text-gray-400">
												<span className="text-green-500 mt-0.5 shrink-0">✓</span>
												{f}
											</li>
										))}
									</ul>
								</div>
							)
						)}
					</div>
				</div>
			</section>

			{/* ── Footer ── */}
			<footer className="relative z-10 w-full border-t border-gray-800/60 bg-gray-900/40 backdrop-blur-sm py-12 px-6">
			<div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
				<div className="col-span-2 sm:col-span-1">
						<p className="text-gray-100 font-extrabold text-lg tracking-tight mb-2">
							resolve
						</p>
						<p className="text-xs text-gray-600 leading-relaxed">
							Everything your organization owns, buys, uses and manages - in one place.
						</p>
					</div>
					<div>
						<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
							Product
						</p>
						<ul className="space-y-2 text-sm text-gray-500">
							<li>
								<a
									href="#modules"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Modules
								</a>
							</li>
							<li>
								<a
									href="#industries"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Industries
								</a>
							</li>
							<li>
								<a
									href="#pricing"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Pricing
								</a>
							</li>
							<li>
								<Link
									href="/signup"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Get started
								</Link>
							</li>
						</ul>
					</div>
					<div>
						<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
							Industries
						</p>
						<ul className="space-y-2 text-sm text-gray-500">
							{INDUSTRY_LIST.map((ind) => (
								<li key={ind.slug}>
									<Link
										href={`/industries/${ind.slug}`}
										className="hover:text-gray-300 transition-colors no-underline"
									>
										{ind.name}
									</Link>
								</li>
							))}
							<li>
								<Link
									href="/industries"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									All industries
								</Link>
							</li>
						</ul>
					</div>
					<div>
						<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
							Account
						</p>
						<ul className="space-y-2 text-sm text-gray-500">
							<li>
								<Link
									href="/login"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Sign in
								</Link>
							</li>
							<li>
								<Link
									href="/signup"
									className="hover:text-gray-300 transition-colors no-underline"
								>
									Register
								</Link>
							</li>
						</ul>
					</div>
				<div>
					<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
						Legal
					</p>
					<ul className="space-y-2 text-sm text-gray-500">
						<li>
							<Link
								href="/legal"
								className="hover:text-gray-300 transition-colors no-underline"
							>
								Terms of Service
							</Link>
						</li>
						<li>
							<Link
								href="/legal#privacy"
								className="hover:text-gray-300 transition-colors no-underline"
							>
								Privacy Policy
							</Link>
						</li>
						<li>
							<Link
								href="/legal#copyright"
								className="hover:text-gray-300 transition-colors no-underline"
							>
								Copyright & IP
							</Link>
						</li>
					</ul>
				</div>
				<div>
					<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
						Contact
					</p>
					<ul className="space-y-2 text-sm text-gray-500">
						<li>
							<a
								href="mailto:resolveishere@gmail.com"
								className="hover:text-gray-300 transition-colors no-underline"
							>
								resolveishere@gmail.com
							</a>
						</li>
						<li>
							<a
								href="tel:+919811186846"
								className="hover:text-gray-300 transition-colors no-underline"
							>
								+91 98111 86846
							</a>
						</li>
					</ul>
				</div>
				</div>
				<div className="border-t border-gray-800/60 pt-6 text-center">
					<p className="text-xs text-gray-700">
						© {new Date().getFullYear()} resolve · Free to use · No credit card required
					</p>
				</div>
			</footer>
		</main>
	);
}
