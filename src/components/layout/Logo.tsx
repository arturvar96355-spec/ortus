import Image from "next/image";
import Link from "next/link";

/** Логотип клиники (файл от клиента). На тёмном фоне — белая версия. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Ортус — центр цифровой имплантации, на главную" className="inline-flex items-center">
      <Image src={light ? "/img/logo-white.png" : "/img/logo.png"} alt="ORTUS — центр цифровой имплантации" width={253} height={70} priority className="h-10 w-auto md:h-11" unoptimized />
    </Link>
  );
}
