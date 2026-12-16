import AnswerBlock from '../components/AnswerBlock'
import { trackContactClick, trackLineClick } from '../components/Analytics'
import FAQSection from '../components/FAQSection'
import SEO from '../components/SEO'
import { contactFaqs, faqJsonLd } from '../content/faqs'
import { brand } from '../content/site'

const secondaryContacts = [
  { label: 'โทรศัพท์', value: brand.phone, href: brand.phoneUrl, onClick: () => trackContactClick('phone_click', 'contact_page_phone') },
  { label: 'อีเมล', value: brand.email, href: `mailto:${brand.email}`, onClick: () => trackContactClick('email_click', 'contact_page_email') },
  { label: 'LinkedIn', value: brand.linkedIn, href: `https://${brand.linkedIn}`, external: true },
]

export default function Contact() {
  return (
    <main>
      <SEO
        title="ติดต่อ Saralak Search | ทัก LINE คุยฟรีเรื่อง SEO, Google Maps และ AI Search"
        description="ทัก LINE คุยฟรี ไม่มีค่าใช้จ่าย สำหรับบริการ SEO, GEO, Local SEO, Google Maps, Content Marketing หรือ Monthly SEO Advisor"
        path="/contact"
        image="/image/og/saralak-search-homepage-og.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': 'https://saralak-search.com/contact#webpage',
              name: 'ติดต่อ Saralak Search',
              url: 'https://saralak-search.com/contact',
              isPartOf: { '@id': 'https://saralak-search.com/#organization' },
            },
            {
              '@type': 'Organization',
              '@id': 'https://saralak-search.com/#organization',
              name: brand.name,
              url: 'https://saralak-search.com',
              email: brand.email,
              telephone: brand.phone,
              contactPoint: {
                '@type': 'ContactPoint',
                email: brand.email,
                telephone: '+66622944999',
                contactType: 'customer service',
                availableLanguage: ['Thai', 'English'],
              },
            },
            faqJsonLd(contactFaqs),
          ],
        }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase text-teal-800">Contact</p>
          <h1 className="break-words text-4xl font-semibold leading-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            ทัก LINE คุยฟรี อยากได้ลูกค้าเพิ่มจาก Google เริ่มตรงไหนดี
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-700">
            คุยฟรี ไม่มีค่าใช้จ่าย และยังไม่ต้องตัดสินใจจ้าง ส่งลิงก์เว็บหรือชื่อร้านมา เล่าว่าธุรกิจทำอะไร
            และอยากได้ลูกค้าแบบไหน แล้วจะแนะนำว่าควรเริ่มจาก SEO, Google Maps หรือ AI Search และแบบไหนเหมาะกับงบ
          </p>
        </div>
      </section>

      <AnswerBlock>
        ทัก LINE มาคุยได้ฟรี ส่งลิงก์เว็บหรือปัญหาที่เจอมาได้เลย ตอบกลับภายใน 1–2 วันทำการ
      </AnswerBlock>

      {/* What to send */}
      <section className="bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">ส่งข้อมูลอะไรมาได้บ้าง</p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'URL เว็บไซต์',
              'ประเภทธุรกิจ',
              'เป้าหมายหลัก เช่น lead, call, booking, AI visibility',
              'ปัญหาที่เจอในปัจจุบัน',
              'บริการที่สนใจ ถ้ามี',
              'งบประมาณคร่าวๆ ถ้าสะดวกแจ้ง',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700">
                <span className="mt-0.5 shrink-0 font-bold text-teal-500">•</span>
                <span className="thai-readable">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LINE primary CTA */}
      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">ช่องทางหลัก</p>
          <p className="mt-4 text-5xl font-bold tracking-tight text-neutral-950">{brand.line}</p>
          <p className="thai-readable mt-3 text-base text-neutral-600">
            คุยฟรี ไม่มีค่าใช้จ่าย ส่งลิงก์เว็บ + ปัญหาที่เจอมาได้เลย ไม่ต้องรอนัด
          </p>
          <div className="mx-auto mt-6 max-w-md rounded-xl border border-teal-100 bg-teal-50 px-5 py-4 text-left">
            <p className="text-sm font-semibold text-teal-900">ทักแล้วได้อะไร</p>
            <ul className="thai-readable mt-2 grid gap-1.5 text-sm leading-6 text-teal-800">
              <li>• ดูเว็บให้ฟรี และบอก 3 จุดที่ควรแก้ก่อน</li>
              <li>• แนะนำว่าควรเริ่มจาก SEO, Google Maps หรือ AI Search</li>
              <li>• บอกแพ็กเกจและราคาที่เหมาะกับงบ ถ้าสนใจจ้างต่อ</li>
            </ul>
          </div>
          <a
            href={brand.lineUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackLineClick('contact_page_line')}
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-[#06C755] px-8 py-3 text-base font-semibold text-white shadow-md shadow-green-900/20 transition hover:bg-[#05b34c]"
          >
            เพิ่มเพื่อน LINE คุยฟรี
          </a>
          <p className="mt-4 text-sm text-neutral-400">ตอบกลับภายใน 1–2 วันทำการ</p>
        </div>
      </section>

      {/* Secondary contacts */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">ช่องทางอื่น</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {secondaryContacts.map(({ label, value, href, external, onClick }) => (
            <article key={label} className="rounded-lg border border-neutral-200 bg-[#fbfaf6] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">{label}</h2>
              <a
                href={href}
                onClick={onClick}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="mt-2 inline-block break-words text-teal-900 hover:text-teal-700"
              >
                {value}
              </a>
            </article>
          ))}
        </div>
      </section>

      <FAQSection faqs={contactFaqs} />
    </main>
  )
}
