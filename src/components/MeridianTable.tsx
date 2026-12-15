export function MeridianTable() {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-300">
            <th className="p-3 font-semibold text-gray-900" rowSpan={2}>Меридіан</th>
            <th className="p-3 font-semibold text-gray-900 text-center" colSpan={2}>Період активності</th>
            <th className="p-3 font-semibold text-gray-900 text-center" colSpan={2}>Період відливу</th>
            <th className="p-3 font-semibold text-gray-900 text-center" colSpan={3}>Період пасивності</th>
          </tr>
          <tr className="bg-gray-50 border-b-2 border-gray-300 text-xs">
            <th className="p-2 font-medium text-gray-700">Час, год</th>
            <th className="p-2 font-medium text-gray-700">Седативна точка</th>
            <th className="p-2 font-medium text-gray-700">Час, год</th>
            <th className="p-2 font-medium text-gray-700">Тонізуюча точка</th>
            <th className="p-2 font-medium text-gray-700">Час, год</th>
            <th className="p-2 font-medium text-gray-700">Тонізуюча точка</th>
            <th className="p-2 font-medium text-gray-700">Посібник</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Легенів</td>
            <td className="p-3 text-center">3–5</td>
            <td className="p-3 text-center text-gray-500">P (I) 5</td>
            <td className="p-3 text-center">5–7</td>
            <td className="p-3 text-center text-gray-500">P (I) 9</td>
            <td className="p-3 text-center">15–17</td>
            <td className="p-3 text-center text-gray-500">P (I) 9</td>
            <td className="p-3 text-center text-gray-500">P (I) 9</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Товстої кишки</td>
            <td className="p-3 text-center">5–7</td>
            <td className="p-3 text-center text-gray-500">GI (II) 2</td>
            <td className="p-3 text-center">7–9</td>
            <td className="p-3 text-center text-gray-500">GI (II) 11</td>
            <td className="p-3 text-center">17–19</td>
            <td className="p-3 text-center text-gray-500">GI (II) 11</td>
            <td className="p-3 text-center text-gray-500">GI (II) 4</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Шлунка</td>
            <td className="p-3 text-center">7–9</td>
            <td className="p-3 text-center text-gray-500">E (III) 45</td>
            <td className="p-3 text-center">9–11</td>
            <td className="p-3 text-center text-gray-500">E (III) 41</td>
            <td className="p-3 text-center">19–21</td>
            <td className="p-3 text-center text-gray-500">E (III) 41</td>
            <td className="p-3 text-center text-gray-500">E (III) 42</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Селезінки і підшлункової залози</td>
            <td className="p-3 text-center">9–11</td>
            <td className="p-3 text-center text-gray-500">RP (IV) 5</td>
            <td className="p-3 text-center">11–13</td>
            <td className="p-3 text-center text-gray-500">RP (IV) 2</td>
            <td className="p-3 text-center">21–23</td>
            <td className="p-3 text-center text-gray-500">RP (IV) 2</td>
            <td className="p-3 text-center text-gray-500">RP (IV) 3</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Серця</td>
            <td className="p-3 text-center">11–13</td>
            <td className="p-3 text-center text-gray-500">C (V) 7</td>
            <td className="p-3 text-center">13–15</td>
            <td className="p-3 text-center text-gray-500">C (V) 9</td>
            <td className="p-3 text-center">23–1</td>
            <td className="p-3 text-center text-gray-500">C (V) 9</td>
            <td className="p-3 text-center text-gray-500">C (V) 7</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Тонкої кишки</td>
            <td className="p-3 text-center">13–15</td>
            <td className="p-3 text-center text-gray-500">IG (V) 8</td>
            <td className="p-3 text-center">15–17</td>
            <td className="p-3 text-center text-gray-500">IG (V) 3</td>
            <td className="p-3 text-center">1–3</td>
            <td className="p-3 text-center text-gray-500">IG (V) 3</td>
            <td className="p-3 text-center text-gray-500">IG (VI) 4</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Сечового міхура</td>
            <td className="p-3 text-center">15–17</td>
            <td className="p-3 text-center text-gray-500">V (VII) 65</td>
            <td className="p-3 text-center">17–19</td>
            <td className="p-3 text-center text-gray-500">V (VII) 67</td>
            <td className="p-3 text-center">3–5</td>
            <td className="p-3 text-center text-gray-500">V (VII) 67</td>
            <td className="p-3 text-center text-gray-500">V (VII) 64</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Нирок</td>
            <td className="p-3 text-center">17–19</td>
            <td className="p-3 text-center text-gray-500">R (VIII) 1</td>
            <td className="p-3 text-center">19–21</td>
            <td className="p-3 text-center text-gray-500">R (VIII) 7</td>
            <td className="p-3 text-center">5–7</td>
            <td className="p-3 text-center text-gray-500">R (VIII) 7</td>
            <td className="p-3 text-center text-gray-500">R (VIII) 3</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Перикарда</td>
            <td className="p-3 text-center">19–21</td>
            <td className="p-3 text-center text-gray-500">MC (IX) 7</td>
            <td className="p-3 text-center">21–23</td>
            <td className="p-3 text-center text-gray-500">MC (IX) 9</td>
            <td className="p-3 text-center">7–9</td>
            <td className="p-3 text-center text-gray-500">MC (IX) 9</td>
            <td className="p-3 text-center text-gray-500">MC (IX) 7</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Трьох полостей тулуба</td>
            <td className="p-3 text-center">21–23</td>
            <td className="p-3 text-center text-gray-500">TR (X) 10</td>
            <td className="p-3 text-center">23–1</td>
            <td className="p-3 text-center text-gray-500">TR (X) 3</td>
            <td className="p-3 text-center">9–11</td>
            <td className="p-3 text-center text-gray-500">TR (X) 3</td>
            <td className="p-3 text-center text-gray-500">TR (X) 4</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Жовчного міхура</td>
            <td className="p-3 text-center">23–1</td>
            <td className="p-3 text-center text-gray-500">VB (XI) 3</td>
            <td className="p-3 text-center">1–3</td>
            <td className="p-3 text-center text-gray-500">VB (XI) 43</td>
            <td className="p-3 text-center">11–13</td>
            <td className="p-3 text-center text-gray-500">VB (XI) 43</td>
            <td className="p-3 text-center text-gray-500">VB (XI) 42</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Печінки</td>
            <td className="p-3 text-center">1–3</td>
            <td className="p-3 text-center text-gray-500">F (XII) 2</td>
            <td className="p-3 text-center">3–5</td>
            <td className="p-3 text-center text-gray-500">F (XII) 8</td>
            <td className="p-3 text-center">13–15</td>
            <td className="p-3 text-center text-gray-500">F (XII) 8</td>
            <td className="p-3 text-center text-gray-500">F (XII) 3</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">
        * Таблиця 1. Воздействие на собственно седативные, тонизирующие точки и пособики согласно ритмической почасовой взаимосвязи (по J. Manaka, J. Vrugart, 1979, с изменениями)
      </p>
    </div>
  )
}
