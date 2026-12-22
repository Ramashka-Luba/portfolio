import s from './ContactParticles.module.scss'
import Particles, {ParticlesProvider} from "@tsparticles/react";
import {useCallback, useMemo} from "react";
import type {Engine, ISourceOptions} from "@tsparticles/engine";
import {loadSlim} from "@tsparticles/slim";

export const ContactParticles = () => {
    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    const particlesOptions: ISourceOptions = useMemo(
        () => ({
            fullScreen: { enable: false },
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        width: 800,
                        height: 800,
                    },
                },
                color: {
                    value: "#ffffff",
                },
                shape: {
                    type: "circle",
                },
                opacity: {
                    value: 0.5,
                },
                size: {
                    value: { min: 1, max: 3 },
                },
                links: {
                    enable: true,
                    distance: 150,
                    color: "#ffffff",
                    opacity: 0.4,
                    width: 1,
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    outModes: {
                        default: "out",
                    },
                },
            },
            interactivity: {
                detectsOn: "window",
                events: {
                    onHover: {
                        enable: true,
                        mode: "repulse",
                    },
                },
                modes: {
                    repulse: {
                        distance: 200,
                    },
                },
            },
        }),
        []
    );

    return (
        <ParticlesProvider init={particlesInit}>
            <Particles
                id="tsparticles"
                className={s.particles}
                options={particlesOptions}
            />
        </ParticlesProvider>
    );
}