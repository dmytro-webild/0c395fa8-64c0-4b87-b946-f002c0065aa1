import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import SiriusLogoModel from "@/components/models/SiriusLogoModel";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<SiriusLogoModel />}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="SIRIUS STAR GROUP"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="SIRIUS STAR"
          title="ХОЛДИНГ ПОЛНОГО ЦИКЛА: СОБЫТИЯ, МЕДИА И ТЕХНОЛОГИИ"
          description="С 2007 года организуем события, рекламу и продакшн в Казахстане. Команда от идеи до результата."
          primaryButton={{
            text: "Обсудить проект",
            href: "https://wa.me/77780077788"
          }}
          secondaryButton={{
            text: "Смотреть проекты",
            href: "#gallery"
          }}
          scrollLabel="Листайте вниз"
          introDelay={0}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="02 / NUMBERS"
          title="ЦИФРЫ И ФАКТЫ"
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-wedding-reception-hall-with-decorated-luxury-table-setting_181624-13771.jpg"
          imageAlt="Beautiful wedding reception hall with a decorated luxury table setting"
          items={[
            {
              value: 2007,
              prefix: "С ",
              label: "Год основания"
            },
            {
              value: 1000,
              suffix: "+",
              label: "Проведенных событий"
            },
            {
              value: 300,
              suffix: "+",
              label: "Услуг под ключ"
            },
            {
              value: 8,
              suffix: "+",
              label: "Лет в LED-сфере"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="НАПРАВЛЕНИЯ ХОЛДИНГА"
          items={[
            {
              title: "SIRIUS EVENT",
              description: "Организация масштабных мероприятий и шоу под ключ.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS MEDIA",
              description: "Комплексное медийное продвижение и рекламные кампании.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS PRODUCTION",
              description: "Кинематографичный видеопродакшн и съемка событий.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS AI",
              description: "Инновационные ИИ-технологии для маркетинга и аналитики.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS LED",
              description: "Монтаж, продажа и обслуживание светодиодных экранов.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            },
            {
              title: "SIRIUS CONSULTING",
              description: "Стратегический бизнес-консалтинг и ивент-маркетинг.",
              button: {
                text: "Обсудить проект",
                href: "#contact"
              }
            }
          ]}
          description="Полный спектр ивент-услуг, медиа и световых технологий."
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="04 / ABOUT"
          title="Всё под ключ, проверенные подрядчики и проекты любого уровня в Казахстане."
          description="С 2007 года холдинг SIRIUS STAR GROUP объединяет медиа, LED-оборудование и продакшн. Сотрудничаем с топовыми брендами и артистами."
          button={{
            text: "Написать в WhatsApp",
            href: "https://wa.me/77780077788"
          }}
          visionTag="05 / VALUES"
          items={[
            {
              title: "КАЧЕСТВО"
            },
            {
              title: "СКОРОСТЬ"
            },
            {
              title: "МАСШТАБ"
            },
            {
              title: "ОПЫТ"
            }
          ]}
          line="✦ Надёжный партнёр с 2007 года."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="НАШИ ПРОЕКТЫ"
          title="КЕЙСЫ И РЕАЛИЗАЦИИ"
          items={[
            {
              title: "BEVERLEE",
              category: "Ивент",
              description: "Масштабная конференция на 2500 участников в Алматы под ключ.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-executives-participating-business-meeting_107420-63850.jpg",
              imageAlt: "Business executives participating in a business meeting"
            },
            {
              title: "TODS",
              category: "Медиа",
              description: "Рекламный проект и продвижение люксового бренда.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-taking-photo-woman-model-studio_23-2148532621.jpg",
              imageAlt: "Man taking a photo of a woman model in studio"
            },
            {
              title: "ЭКРАНЫ",
              category: "Технологии",
              description: "Проектирование и монтаж светодиодного оборудования.",
              imageSrc: "https://img.b2bpic.net/free-photo/spotlight-illuminates-stage-set-popular-concert-generated-by-ai_188544-39953.jpg",
              imageAlt: "Spotlight illuminates stage set at popular concert generated by AI"
            },
            {
              title: "СВАДЬБА",
              category: "Event",
              description: "Организация эксклюзивного частного торжества под ключ.",
              imageSrc: "https://img.b2bpic.net/free-photo/glam-perfect-setting-tableware-appliances_8353-9912.jpg",
              imageAlt: "Glam of the perfect setting tableware and appliances"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="06 / PROCESS"
          title="КАК МЫ РАБОТАЕМ"
          description="Четкий порядок взаимодействия на всех этапах."
          items={[
            {
              title: "Заявка",
              description: "Получаем ваш запрос и фиксируем основные задачи."
            },
            {
              title: "Бриф и смета",
              description: "Формируем детализированный бюджет и концепцию."
            },
            {
              title: "Подготовка",
              description: "Реализуем все этапы производства и технической сборки."
            },
            {
              title: "Проведение",
              description: "Обеспечиваем безупречный результат и детальный отчёт."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="ГОТОВЫ НАЧАТЬ ПРОЕКТ?"
          fields={[
            {
              name: "name",
              label: "Ваше имя",
              type: "text",
              placeholder: "Представьтесь, пожалуйста",
              required: true
            },
            {
              name: "phone",
              label: "Телефон",
              type: "tel",
              placeholder: "+7 778 007 77 88",
              required: true
            },
            {
              name: "email",
              label: "E-mail",
              type: "email",
              placeholder: "ben@sirius-star.kz"
            },
            {
              name: "message",
              label: "Описание задачи",
              type: "textarea",
              placeholder: "Расскажите о предстоящем проекте",
              required: true
            }
          ]}
          servicesLabel="Направление"
          services={[
            "Event",
            "Media",
            "Production",
            "AI решения",
            "LED экраны",
            "Консалтинг"
          ]}
          button={{
            text: "Отправить заявку"
          }}
          successText="Заявка отправлена, спасибо!"
          sendingText="Отправка..."
          errorText="Ошибка отправки. Попробуйте еще раз."
        />
      </div>
    </>
  );
}
