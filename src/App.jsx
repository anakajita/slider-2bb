import { useState } from 'react'
import './App.css'
import Carmy from './assets/01-20250916.webp'
import Cjoa from './assets/01-20250828.webp'
import Curs from './assets/iluminadorbastao.webp'
import Slider1 from './assets/skincare.jpg'
import Slider2 from './assets/lumiverse.jpg'
import Slider3 from './assets/candycrush.jpg'
import Slider4 from './assets/edicaolimitadaa.jpg'
import Logo from './assets/logokikoo.webp'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="skincare.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="lumiverse.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="candycrush.jpg" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="edicaolimitadaa.jpg" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Cjoa} alt="" className="img-card" />
              <h2 className="titulo-card">3d hydra lipgloss</h2>
              <p className="desc">Gloss hidratante com efeito 3D e extrato de Bidens, que garante brilho intenso e conforto.
Textura macia, não pegajosa, de fácil aplicação e longa duração.
Disponível em 30 cores com acabamentos variados.
</p>
              <p className="preco">R$ 82,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (3197)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Carmy} alt="" className="img-card" />
              <h2 className="titulo-card">Unlimited blush</h2>
              <p className="desc">Blush em pó de longa duração com efeito modulável, ideal para realçar a tez e garantir um look saudável e radiante do dia à noite.
</p>
              <p className="preco">R$ 76,50</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (324)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Curs} alt="" className="img-card" />
              <h2 className="titulo-card">Radiant touch creamy stick highlighter</h2>
              <p className="desc">Iluminador em stick com textura cremosa e óleo de jojoba, que garante luminosidade natural.
Fácil de aplicar e esfumar, cria pontos de luz radiantes com precisão.
Embalagem elegante e prática para um acabamento profissional.
</p>
              <p className="preco">R$ 74,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (391)</div>
              <div className="off">- 15%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe width="560" height="315" src="https://www.youtube.com/embed/FjQ_6eZxDKs?si=5iH2TC5lbbPQvdzo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

        </section>
        
        <footer>

          <img src={Logo} alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
