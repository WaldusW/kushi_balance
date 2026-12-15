import Link from 'next/link'

export default function Home() {
  return (
    <article className="max-w-4xl">
      {/* Breadcrumbs */}
      <nav className="text-sm text-blue-900 mb-6 flex gap-2 font-medium">
        <Link href="/" className="hover:underline">Home</Link>
        <span>&gt;</span>
        <span className="text-gray-500">Clinical Resources</span>
      </nav>

      {/* Hero Title */}
      <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-gray-900 leading-tight">
        Yin–Yang as a Language of Regulation
      </h1>

      <p className="text-xl text-gray-600 mb-10 max-w-3xl leading-relaxed">
        The Balance Lab — це місце, де давня мова інь-ян зустрічається з сучасною фізіологією, патологією та фізикою. Ми пропонуємо <strong>структуру мислення</strong>: бачити систему як динамічну рівновагу — і перевіряти кожне твердження на доказах.
      </p>

      <div className="grid md:grid-cols-2 gap-6 not-prose mb-12">
        <Link href="/concepts" className="group block p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900">Concepts</h2>
          <p className="text-gray-600 text-sm">Що таке інь-ян, якщо це не містика. Розбір оригінальних текстів та виправлення хибних уявлень.</p>
        </Link>
        <Link href="/kushi" className="group block p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900">Kushi&apos;s Framework</h2>
          <p className="text-gray-600 text-sm">Що Куші сказав, що влучив, а що — ні. Критичний огляд макробіотики.</p>
        </Link>
        <Link href="/bridges/physiology" className="group block p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900">Physiology</h2>
          <p className="text-gray-600 text-sm">Симпатика/парасимпатика, HRV, циркадний ритм та їхній зв'язок з інь-ян.</p>
        </Link>
        <Link href="/bridges/pathology" className="group block p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all bg-white">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900">Pathology</h2>
          <p className="text-gray-600 text-sm">Запалення, метаболічний синдром, стрес — мова дисрегуляції.</p>
        </Link>
      </div>

      <div className="border-t border-gray-200 pt-8 mt-8">
        <h2 className="text-2xl font-bold font-serif text-gray-900 mb-4">Наш принцип</h2>
        <blockquote className="border-l-4 border-blue-900 pl-6 italic text-gray-700 my-4 text-lg bg-gray-50 py-4 pr-4 rounded-r-lg">
          «Ми не даємо відповідей. Ми даємо структуру мислення — і завжди повертаємося до доказів.»
        </blockquote>
      </div>
    </article>
  )
}
