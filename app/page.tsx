import Image from "next/image"
import { SearchIcon } from "lucide-react"
import Header from "./_components/header"
import { Button } from "./_components/ui/button"
import { Input } from "./_components/ui/input"

const Home = () => {
  return (
    <div>
      {/* header */}
      <Header />
      <div className="p-5">
        <h2 className="text-xl font-bold">Olá, Leandro</h2>
        <p>Segunda-Feira, 03 de Novembro</p>

        <div className="mt-6 flex items-center gap-2">
          <Input placeholder="Faça sua busca" />
          <Button>
            <SearchIcon />
          </Button>
          <div className="relative mt-6 h-[150px] w-full">
            <Image
              alt="Agende com o melhor barbeiro"
              src="/banner-01.png"
              fill
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
export default Home
