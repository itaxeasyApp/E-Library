import { create } from "zustand"
import { devtools } from "zustand/middleware"
import type { CaseLaw, CaseLawSearchFilters } from "@/services/case-law-service"
import { useCaseLawService } from "@/services/case-law-service"

interface CaseLawState {
  cases: CaseLaw[]
  loading: boolean
  error: string | null
  searchQuery: string
  filters: CaseLawSearchFilters
  totalResults: number
  currentPage: number

  // Actions
  searchCases: (query: string, filters?: CaseLawSearchFilters) => Promise<void>
  loadMoreCases: () => Promise<void>
  setFilters: (filters: Partial<CaseLawSearchFilters>) => void
  setSearchQuery: (query: string) => void
  clearResults: () => void
  clearError: () => void
}

export const useCaseLawStore = create<CaseLawState>()(
  devtools(
    (set, get) => {
      const { searchCaseLaws } = useCaseLawService() // ✅ MUST call it

      return {
        cases: [],
        loading: false,
        error: null,
        searchQuery: "",
        filters: {},
        totalResults: 0,
        currentPage: 1,

        searchCases: async (query, filters = {}) => {
          set({ loading: true, error: null, searchQuery: query, currentPage: 1 })

          try {
            const result = await searchCaseLaws({
              ...filters,
              searchQuery: query,
            })

            set({
              cases: result.caseLaws,       // ✅ correct key
              totalResults: result.totalCount,
              loading: false,
            })
          } catch (error) {
            set({
              error: error instanceof Error ? error.message : "Failed to search cases",
              loading: false,
            })
          }
        },

        loadMoreCases: async () => {
          const { searchQuery, filters, currentPage, loading } = get()
          if (loading) return

          set({ loading: true })

          try {
            const nextPage = currentPage + 1
            const result = await searchCaseLaws({
              ...filters,
              searchQuery,
            })

            set((state) => ({
              cases: [...state.cases, ...result.caseLaws], // ✅ correct key
              currentPage: nextPage,
              loading: false,
            }))
          } catch (error) {
            set({
              error: error instanceof Error ? error.message : "Failed to load more cases",
              loading: false,
            })
          }
        },

        setFilters: (filters) => {
          set((state) => ({ filters: { ...state.filters, ...filters } }))
        },

        setSearchQuery: (query) => {
          set({ searchQuery: query })
        },

        clearResults: () => {
          set({ cases: [], totalResults: 0, currentPage: 1, searchQuery: "" })
        },

        clearError: () => {
          set({ error: null })
        },
      }
    },
    { name: "case-law-store" },
  ),
)
