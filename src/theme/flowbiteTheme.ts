import { createTheme } from 'flowbite-react'

/** Shared HRIS Flowbite theme — light, blue accents, matches existing UI */
export const hrisTheme = createTheme({
  textInput: {
    field: {
      input: {
        colors: {
          gray: 'border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500',
          failure:
            'border-red-500 bg-red-50 text-red-900 placeholder-red-400 focus:border-red-500 focus:ring-red-500',
        },
        withIcon: {
          on: 'pl-10',
          off: '',
        },
      },
      icon: {
        svg: 'h-5 w-5 text-gray-400',
      },
    },
  },
  select: {
    field: {
      select: {
        colors: {
          gray: 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500',
          failure:
            'border-red-500 bg-red-50 text-red-900 focus:border-red-500 focus:ring-red-500',
        },
      },
    },
  },
  textarea: {
    colors: {
      gray: 'border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500',
      failure:
        'border-red-500 bg-red-50 text-red-900 placeholder-red-400 focus:border-red-500 focus:ring-red-500',
    },
  },
  fileInput: {
    base: 'block w-full max-w-full cursor-pointer rounded-lg border text-sm text-gray-600 file:me-3 file:cursor-pointer file:rounded-md file:border file:border-gray-300 file:bg-white file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-gray-700 hover:file:bg-gray-50 focus:outline-none focus:ring-1',
    colors: {
      gray: 'border-gray-300 bg-white focus:border-blue-500 focus:ring-blue-500',
      failure:
        'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-500',
    },
  },
  table: {
    root: {
      base: 'w-full min-w-full table-auto text-left text-sm text-gray-900',
      shadow: 'hidden',
      wrapper: 'relative w-full',
    },
    head: {
      base: 'bg-gray-50 text-xs uppercase text-gray-700',
      cell: {
        base: 'px-4 py-3 font-semibold text-gray-700 whitespace-nowrap',
      },
    },
    body: {
      base: 'divide-y divide-gray-200 bg-white',
      cell: {
        base: 'px-4 py-3 text-sm font-normal text-gray-900 whitespace-nowrap',
      },
    },
    row: {
      base: 'border-b border-gray-100 bg-white',
      hovered: 'hover:bg-gray-50',
      striped: '',
    },
  },
  pagination: {
    pages: {
      base: 'inline-flex items-center gap-1',
      showIcon: 'inline-flex items-center gap-0.5',
      previous: {
        base: 'rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 enabled:hover:bg-gray-50 enabled:hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50',
        icon: 'h-3.5 w-3.5',
      },
      next: {
        base: 'rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 enabled:hover:bg-gray-50 enabled:hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50',
        icon: 'h-3.5 w-3.5',
      },
      selector: {
        base: 'min-w-[2rem] rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs font-medium text-gray-600 enabled:hover:bg-gray-50 enabled:hover:text-gray-900',
        active:
          'border-blue-500 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800',
        disabled: 'cursor-not-allowed opacity-50',
      },
    },
  },
  modal: {
    root: {
      base: 'fixed inset-0 z-50 overflow-y-auto overflow-x-hidden',
      show: {
        on: 'grid place-items-center bg-gray-900/50 p-4',
        off: 'hidden',
      },
      positions: {
        center: '',
      },
    },
    content: {
      base: 'relative h-auto w-full max-h-[calc(100dvh-2rem)] p-0 focus:outline-none',
      inner:
        'relative flex max-h-[inherit] w-full flex-col rounded-lg bg-white shadow-xl',
    },
    header: {
      base: 'flex items-center justify-between rounded-t-lg border-b border-gray-200 px-6 py-4',
      title: 'text-lg font-semibold text-gray-900',
      close: {
        base: 'ms-auto inline-flex rounded-lg bg-transparent p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900',
        icon: 'h-5 w-5',
      },
    },
    body: {
      base: 'flex-1 overflow-y-auto px-6 py-4',
    },
    footer: {
      base: 'flex flex-wrap items-center justify-end gap-2 rounded-b-lg border-t border-gray-200 px-6 py-4',
    },
  },
  alert: {
    base: 'flex items-start gap-2 rounded-lg border p-4 text-sm',
    borderAccent: '',
    color: {
      failure: 'border-red-200 bg-red-50 text-red-800',
      success: 'border-green-200 bg-green-50 text-green-800',
      info: 'border-blue-200 bg-blue-50 text-blue-800',
    },
    closeButton: {
      base: 'ms-auto inline-flex rounded-lg p-1.5 hover:bg-black/5 focus:ring-2 focus:ring-gray-200',
      icon: 'h-4 w-4',
      color: {
        failure: 'text-red-600',
        success: 'text-green-600',
        info: 'text-blue-600',
      },
    },
  },
  card: {
    root: {
      base: 'block w-full max-w-none rounded-lg border border-gray-200 bg-white shadow-sm',
      children: 'p-0',
    },
  },
  sidebar: {
    root: {
      base: 'h-full',
      collapsed: {
        on: 'w-16',
        off: 'w-full',
      },
      inner:
        'h-full overflow-y-auto overflow-x-hidden rounded-none bg-slate-800 px-0 py-0',
    },
    item: {
      base: 'group flex w-full items-center rounded-lg px-0 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-white/10 hover:text-white',
      active: 'bg-blue-600/20 text-white',
      collapsed: {
        insideCollapse: 'pl-10',
        noIcon: 'font-bold',
      },
      content: {
        base: 'min-w-0 whitespace-nowrap',
      },
      icon: {
        base: 'me-2 h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-white',
        active: 'text-white',
      },
      label: '',
      listItem: 'list-none',
    },
    items: {
      base: 'space-y-1',
    },
    itemGroup: {
      base: 'mt-0 space-y-1 border-0 pt-0',
    },
    logo: {
      base: 'mb-4 flex flex-col border-b border-white/10 px-2 pb-4',
      collapsed: {
        on: 'hidden',
        off: '',
      },
      img: 'hidden',
    },
  },
  label: {
    root: {
      base: 'mb-2 block text-sm font-medium text-gray-700',
      colors: {
        default: 'text-gray-700',
      },
    },
  },
  button: {
    base: 'relative flex items-center justify-center rounded-lg text-center font-medium focus:outline-none focus:ring-4',
    size: {
      xs: 'h-8 px-2.5 text-xs',
      sm: 'h-9 px-3 text-sm',
      md: 'h-10 px-5 text-sm',
      lg: 'h-11 px-5 text-base',
      xl: 'h-12 px-6 text-base',
    },
    color: {
      blue: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300',
      light:
        'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus:ring-gray-200',
      red: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
    },
  },
  spinner: {
    base: 'inline animate-spin text-gray-400',
    color: {
      info: 'fill-blue-600 text-gray-200',
      gray: 'fill-blue-600 text-gray-200',
    },
    size: {
      xs: 'h-3 w-3',
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-8 w-8',
      xl: 'h-10 w-10',
    },
  },
})
