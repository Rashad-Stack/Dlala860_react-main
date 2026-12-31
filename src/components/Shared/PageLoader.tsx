import { motion } from "framer-motion";
import logo from "@/assets/images/logo.png";

export default function PageLoader() {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
            {/* Background radial gradient for a premium feel */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)] opacity-10"></div>

            <div className="relative flex flex-col items-center">
                {/* Animated Logo Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -10, 0]
                    }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        y: {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    className="mb-8"
                >
                    <img
                        src={logo}
                        alt="Dlala Logo"
                        className="h-24 w-auto object-contain drop-shadow-[0_0_15px_rgba(var(--primary),0.3)]"
                    />
                </motion.div>

                {/* Loading Text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center"
                >
                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        Preparing Your Dashboard
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Setting up your personal study hub...
                    </p>
                </motion.div>

                {/* Progress Bar Container */}
                <div className="mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-muted">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.5,
                            ease: "easeInOut",
                        }}
                        className="h-full w-full bg-primary"
                        style={{
                            backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
                        }}
                    />
                </div>

                {/* Decorative elements */}
                <motion.div
                    animate={{
                        rotate: 360,
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute -z-10 h-72 w-72 rounded-full border border-primary/20 bg-primary/5 blur-3xl"
                />
            </div>

            {/* Footer text or minor detail */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 text-sm text-muted-foreground/60"
            >
                © {new Date().getFullYear()} Dlala. All rights reserved.
            </motion.div>
        </div>
    );
}
