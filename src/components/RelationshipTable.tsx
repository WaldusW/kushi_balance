export function RelationshipTable() {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-rose-50 border-b-2 border-rose-300">
            <th className="p-3 font-semibold text-rose-900 w-1/4">Пара (Приклад)</th>
            <th className="p-3 font-semibold text-rose-900 w-1/4">Типи / Ознаки (ТКМ)</th>
            <th className="p-3 font-semibold text-rose-900">Динаміка стосунків (За Куші)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">1. Пара «Дерево + Дерево»</td>
            <td className="p-3">Рік: 3 або 4 (Дерево)</td>
            <td className="p-3 text-gray-700"><strong>Ідеальний союз.</strong> Обидва активні, творчі та мрійливі. Вони розуміють один одного з півслову. Ризик: можуть занадто захопитися мріями і забути про побут.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">2. Пара «Дерево + Вогонь»</td>
            <td className="p-3">Рік: 3/4 (Дерево) + 9 (Вогонь)</td>
            <td className="p-3 text-gray-700"><strong>Дуже хороший союз.</strong> Дерево підживлює Вогонь. Дерево пропонує ідеї, Вогонь їх реалізує та надихає. Енергія в парі постійно циркулює.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">3. Пара «Земля + Метал»</td>
            <td className="p-3">Рік: 2/5/8 (Земля) + 6/7 (Метал)</td>
            <td className="p-3 text-gray-700"><strong>Стабільний союз.</strong> Земля дає Металлу безпеку та ґрунт під ногами. Метал дає Землі структуру та порядок. Вони створюють міцну сім'ю.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">4. Пара «Вода + Дерево»</td>
            <td className="p-3">Рік: 1 (Вода) + 3/4 (Дерево)</td>
            <td className="p-3 text-gray-700"><strong>Підтримуючий союз.</strong> Вода живить Дерево. Вода (партнер 1) підтримує і плекає Дерево (партнер 2), дозволяючи йому рости і досягати цілей.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">5. Пара «Вогонь + Земля»</td>
            <td className="p-3">Рік: 9 (Вогонь) + 2/5/8 (Земля)</td>
            <td className="p-3 text-gray-700"><strong>Компромісний союз.</strong> Вогонь зігріває Землю, але Земля може здаватися Вогню занадто нудною. Потрібно докладати зусиль, щоб підтримувати пристрасть.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">6. Пара «Протилежності» (Дерево + Земля)</td>
            <td className="p-3">Рік: 3/4 (Дерево) + 2/5/8 (Земля)</td>
            <td className="p-3 text-gray-700"><strong>Складний союз.</strong> Дерево хоче руху, Земля — стабільності. Вони сильно притягуються, але в побуті виникає багато конфліктів. Потрібна велика повага до свободи один одного.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">7. Група крові: A + O</td>
            <td className="p-3">Кров: A (Інтуїтивний) + O (Логічний)</td>
            <td className="p-3 text-gray-700"><strong>Лідер і помічник.</strong> Куші вважав, що «O» схильний вести за собою, а «A» — адаптуватися і підтримувати. O дає впевненість, A — емоційну глибину.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">8. Група крові: B + AB</td>
            <td className="p-3">Кров: B (Імпульсивний) + AB (Холодний)</td>
            <td className="p-3 text-gray-700"><strong>Незвичайна пара.</strong> B привносить емоції та спонтанність, AB — логіку та спокій. AB часто виступає «якорем» для бурхливої енергії B.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">9. Пульс: Схожий</td>
            <td className="p-3">Фізіологія: Однаковий ритм</td>
            <td className="p-3 text-gray-700"><strong>Гармонійна пара.</strong> Якщо сила і ритм пульсу однакові (наприклад, обидва їдять легку їжу і не мають хронічного стресу), партнери резонують на одній частоті.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">10. Пульс: Різний</td>
            <td className="p-3">Фізіологія: Сильний vs. Слабкий</td>
            <td className="p-3 text-gray-700"><strong>Пара, що вимагає адаптації.</strong> Один веде активний спосіб життя, інший — пасивний. Їм потрібно докладати більше зусиль, щоб синхронізувати свої ритми (наприклад, разом займатися спортом або змінити дієту).</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
