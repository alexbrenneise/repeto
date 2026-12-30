import Image from "next/image";
import Link from "next/link";

type LogoProps = {
    width?: number;
};

const LOGO_RATIO = 189 / 1337;

const Logo = ({ width = 156 }: LogoProps) => (
    <Link href="/" aria-label="Repeto" style={{ display: "inline-flex" }}>
        <Image
            src="/brand/logo.svg"
            alt="Repeto"
            width={width}
            height={Math.round(width * LOGO_RATIO)}
            priority
        />
    </Link>
);

export default Logo;
