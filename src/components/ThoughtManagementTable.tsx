export function ThoughtManagementTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[850px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-blue-50 border-b-2 border-blue-300">
            <th className="p-3 font-semibold text-blue-900 w-1/4">Аспект</th>
            <th className="p-3 font-semibold text-blue-900">Куші</th>
            <th className="p-3 font-semibold text-blue-900">Садхгуру</th>
            <th className="p-3 font-semibold text-blue-900">Сучасна психологія</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Що таке думка?</td>
            <td className="p-3 text-gray-700">«Хмара», вібрація, ілюзія</td>
            <td className="p-3 text-gray-700">Продукт розуму, який не є вами</td>
            <td className="p-3 text-gray-700">Когнітивний процес, продукт мозку</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Чи можна «видалити» думку?</td>
            <td className="p-3 text-gray-700">Ні, можна лише спостерігати</td>
            <td className="p-3 text-gray-700">Ні, розум лише додає й множить</td>
            <td className="p-3 text-gray-700">Ні, придушення підсилює думку</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Метод</td>
            <td className="p-3 text-gray-700">Медитація на порожнечу (не-думання)</td>
            <td className="p-3 text-gray-700">Isha Kriya: дистанціювання через відчуття живості</td>
            <td className="p-3 text-gray-700">ACT, майндфулнес, ERP</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Ставлення до думки</td>
            <td className="p-3 text-gray-700">«Не борись, дозволь пройти»</td>
            <td className="p-3 text-gray-700">«Не борись, побач дистанцію»</td>
            <td className="p-3 text-gray-700">«Не ототожнюйся, спостерігай»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Роль тіла</td>
            <td className="p-3 text-gray-700">Харчування, дихання, постава</td>
            <td className="p-3 text-gray-700">Відчуття живості (дихання, серцебиття)</td>
            <td className="p-3 text-gray-700">Інтероцепція, тілесна усвідомленість</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Мета</td>
            <td className="p-3 text-gray-700">Побачити «блакитне небо»</td>
            <td className="p-3 text-gray-700">Кінець страждання через дистанцію</td>
            <td className="p-3 text-gray-700">Психологічна гнучкість, зменшення симптомів</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export function NegativeThoughtTechniquesTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[800px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-emerald-50 border-b-2 border-emerald-300">
            <th className="p-3 font-semibold text-emerald-900 w-1/4">Техніка</th>
            <th className="p-3 font-semibold text-emerald-900">Що робити</th>
            <th className="p-3 font-semibold text-emerald-900">Доказова база</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Когнітивна децентрація</td>
            <td className="p-3 text-gray-700">Спостерігати думку як «просто думку»: «Я помічаю, що в мене є думка, що...»</td>
            <td className="p-3 text-gray-700">ACT, майндфулнес (сильні докази)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Інтероцептивна увага</td>
            <td className="p-3 text-gray-700">Зосередитися на диханні, серцебитті, тілі; перевести увагу з думок на відчуття живості</td>
            <td className="p-3 text-gray-700">Дослідження інтероцепції, медитації</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Прийняття (Acceptance)</td>
            <td className="p-3 text-gray-700">Не боротися з думкою; дозволити їй бути; спостерігати, як вона проходить</td>
            <td className="p-3 text-gray-700">ACT (сильні докази)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Парадоксальна інтенція</td>
            <td className="p-3 text-gray-700">Замість «не думати про мавпу» — уявити мавпу якомога яскравіше, поки тривога не знизиться</td>
            <td className="p-3 text-gray-700">Франкл; дослідження ОКР</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Експозиція (ERP)</td>
            <td className="p-3 text-gray-700">Залишатися в ситуації, яка викликає тривогу, без компульсій; тривога знижується сама</td>
            <td className="p-3 text-gray-700">ERP (золотий стандарт ОКР)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Переоцінка (Reappraisal)</td>
            <td className="p-3 text-gray-700">Змінити значення думки: «Це не загроза, це просто думка»</td>
            <td className="p-3 text-gray-700">КПТ (сильні докази)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Дихання (довгий видих)</td>
            <td className="p-3 text-gray-700">Видих довший за вдих (4-6 або 4-7-8); активує парасимпатичну систему</td>
            <td className="p-3 text-gray-700">Дослідження HRV, дихання</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">«Все одно» (Anyway)</td>
            <td className="p-3 text-gray-700">Діяти без почуття: не чекати натхнення; зробити маленький крок</td>
            <td className="p-3 text-gray-700">Поведінкова активація (сильні докази)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Медитація на порожнечу</td>
            <td className="p-3 text-gray-700">Спостерігати думки, не боротися; повертатися до тиші; 5–10 хвилин</td>
            <td className="p-3 text-gray-700">Медитація (помірні докази)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Зосередження на відчутті живості</td>
            <td className="p-3 text-gray-700">Знайти відчуття живого тіла (дихання, серцебиття, тепло); платити увагу 5–10 хвилин</td>
            <td className="p-3 text-gray-700">Інтероцепція, майндфулнес (помірні докази)</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}