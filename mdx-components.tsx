import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    // Стилі для заголовків H1 (Головний заголовок сторінки)
    h1: ({ children, ...props }) => (
      <h1
        {...props}
        className="font-serif text-4xl md:text-5xl font-bold text-[#3a3a35] mb-8 mt-4 leading-tight"
      >
        {children}
      </h1>
    ),
    // Стилі для заголовків H2 (Розділи)
    h2: ({ children, ...props }) => (
      <h2
        {...props}
        className="font-serif text-2xl md:text-3xl font-semibold text-[#5b6b4f] mt-12 mb-4 pb-2 border-b border-gray-200"
      >
        {children}
      </h2>
    ),
    // Стилі для заголовків H3 (Підрозділи)
    h3: ({ children, ...props }) => (
      <h3
        {...props}
        className="font-serif text-xl md:text-2xl font-semibold text-[#3a3a35] mt-8 mb-3"
      >
        {children}
      </h3>
    ),
    // Стилі для параграфів
    p: ({ children, ...props }) => (
      <p
        {...props}
        className="text-gray-700 leading-relaxed mb-6 text-lg"
      >
        {children}
      </p>
    ),
    // Стилі для списків
    ul: ({ children, ...props }) => (
      <ul
        {...props}
        className="list-disc pl-6 space-y-2 mb-6 text-gray-700 text-lg"
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        {...props}
        className="list-decimal pl-6 space-y-2 mb-6 text-gray-700 text-lg"
      >
        {children}
      </ol>
    ),
    // Стилі для цитат (як у лекціях)
    blockquote: ({ children, ...props }) => (
      <blockquote
        {...props}
        className="border-l-4 border-[#7a8c6d] pl-6 italic text-gray-600 my-8 bg-[#f4f1ea] py-4 pr-4 rounded-r-lg"
      >
        {children}
      </blockquote>
    ),
    // Стилі для таблиць (якщо вони використовуються в MDX)
    table: ({ children, ...props }) => (
      <div className="overflow-x-auto my-8">
        <table {...props} className="w-full text-left border-collapse text-sm">
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }) => (
      <th {...props} className="p-3 font-semibold text-gray-900 bg-gray-50 border-b-2 border-gray-300">
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td {...props} className="p-3 border-b border-gray-200 text-gray-700">
        {children}
      </td>
    ),
  }
}
