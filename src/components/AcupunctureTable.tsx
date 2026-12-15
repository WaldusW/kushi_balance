export function AcupunctureTable() {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-300">
            <th className="p-3 font-semibold text-gray-900 w-1/4">Стан / Сфера</th>
            <th className="p-3 font-semibold text-gray-900 w-1/4">Рівень доказовості</th>
            <th className="p-3 font-semibold text-gray-900">Що кажуть дослідження (2024–2026)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Нудота після хіміотерапії (CINV)</td>
            <td className="p-3 text-green-700 font-semibold">Сильний</td>
            <td className="p-3 text-gray-700">Електроакупунктура значно покращує контроль нудоти при додаванні до стандартної терапії. Підтверджено Cochrane.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Післяопераційний зубний біль</td>
            <td className="p-3 text-green-700 font-semibold">Сильний</td>
            <td className="p-3 text-gray-700">Одна з найбільш вивчених сфер. Ефективність підтверджена численними клінічними випробуваннями.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Мігрень (профілактика)</td>
            <td className="p-3 text-yellow-600 font-semibold">Помірний</td>
            <td className="p-3 text-gray-700">Кокранівський огляд (2025) підтверджує зменшення частоти нападів після курсу лікування.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Хронічний біль у спині</td>
            <td className="p-3 text-yellow-600 font-semibold">Помірний</td>
            <td className="p-3 text-gray-700">Мета-аналіз (2026) показав помірне знеболювання (Hedges' g = 0.57) порівняно з фіктивною акупунктурою.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Фіброміалгія, тенісний лікоть, карпальний тунель</td>
            <td className="p-3 text-orange-600 font-semibold">Слабкий / Суперечливий</td>
            <td className="p-3 text-gray-700">Потребують подальших досліджень. Деякі дані вказують на користь, але дизайн досліджень часто обмежений.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Астма, залежності, реабілітація після інсульту</td>
            <td className="p-3 text-gray-500 font-semibold">Недостатньо даних</td>
            <td className="p-3 text-gray-700">Може бути корисною як ад'ювант, але бракує великих рандомізованих контрольованих досліджень.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">
        * Методологічна проблема: «фіктивна акупунктура» (sham) часто дає схожий ефект через очікування пацієнта, що ускладнює доведення специфічної дії.
      </p>
    </div>
  )
}
