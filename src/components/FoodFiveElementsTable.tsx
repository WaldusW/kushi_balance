export function FoodFiveElementsTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[800px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-amber-50 border-b-2 border-amber-300">
            <th className="p-3 font-semibold text-amber-900">Рух / Елемент</th>
            <th className="p-3 font-semibold text-amber-900">Смак</th>
            <th className="p-3 font-semibold text-amber-900">Сезон</th>
            <th className="p-3 font-semibold text-amber-900">Приклади їжі</th>
            <th className="p-3 font-semibold text-amber-900">Спосіб готування</th>
            <th className="p-3 font-semibold text-amber-900">Порада Куші</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Вгору (Дерево)</td>
            <td className="p-3">Кислий</td>
            <td className="p-3">Весна</td>
            <td className="p-3 text-gray-700">Зелень, паростки, квашені овочі, лимон, оцет (у малих кількостях)</td>
            <td className="p-3 text-gray-700">Легке готування, швидке обсмажування, свіжі салати</td>
            <td className="p-3 text-gray-700">«Трохи більше кислого навесні, але не тільки кисле»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Розширення (Вогонь)</td>
            <td className="p-3">Гіркий</td>
            <td className="p-3">Літо</td>
            <td className="p-3 text-gray-700">Гіркі овочі (кульбаба, редис), бобові, цільні злаки, спеції</td>
            <td className="p-3 text-gray-700">Тушкування, легке обсмажування, страви з теплими спеціями</td>
            <td className="p-3 text-gray-700">«Влітку — трохи більше гіркого, але не тільки»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Вниз (Земля)</td>
            <td className="p-3">Солодкий</td>
            <td className="p-3">Пізнє літо / міжсезоння</td>
            <td className="p-3 text-gray-700">Коренеплоди (морква, буряк, пастернак), гарбуз, солодкі овочі, цільні злаки</td>
            <td className="p-3 text-gray-700">Тривале тушкування, запікання, супи</td>
            <td className="p-3 text-gray-700">«Солодке — це природна солодкість овочів, а не цукор»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Збирання (Метал)</td>
            <td className="p-3">Гострий</td>
            <td className="p-3">Осінь</td>
            <td className="p-3 text-gray-700">Редис, хрін, гірчиця, цибуля, часник, білі овочі</td>
            <td className="p-3 text-gray-700">Квашення, маринування, коротке обсмажування</td>
            <td className="p-3 text-gray-700">«Восени — трохи більше гострого, але не тільки»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Плавання (Вода)</td>
            <td className="p-3">Солоний</td>
            <td className="p-3">Зима</td>
            <td className="p-3 text-gray-700">Морські водорості, соєвий соус (тамарі), квашені овочі, коренеплоди</td>
            <td className="p-3 text-gray-700">Тривале тушкування, супи, маринування</td>
            <td className="p-3 text-gray-700">«Взимку — трохи більше солоного, але не тільки»</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">
        * Таблиця базується на лекції Мічіо Куші «П'ять трансформацій» (1984). Це культурний та філософський контекст, а не медична дієтична рекомендація.
      </p>
    </div>
  )
}