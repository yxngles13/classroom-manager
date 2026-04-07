import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import {MOCK_SUBJECTS} from "@/constants/mock-data.ts";

export const dataProvider: DataProvider = {
    getList: async <TData extends BaseRecord = BaseRecord>({ resource, filters, sorters, pagination } : GetListParams) : Promise<GetListResponse<TData>> =>{
        if (resource != 'subjects') {
            return {data: [] as TData[], total: 0};
        }

        let data = [...MOCK_SUBJECTS] as unknown as TData[];

        // Filter by department
        const departmentFilter = filters?.find(f => 'field' in f && f.field === 'department' && f.operator === 'eq');
        if (departmentFilter && 'value' in departmentFilter) {
            data = data.filter((item: any) => item.department === departmentFilter.value);
        }

        // Simple search filter
        const searchFilter = filters?.find(f => 'field' in f && f.field === 'q' && f.operator === 'contains');
        if (searchFilter && 'value' in searchFilter) {
            const query = (searchFilter.value as string).toLowerCase();
            data = data.filter((item: any) => 
                item.name.toLowerCase().includes(query) || 
                item.code.toLowerCase().includes(query)
            );
        }

        return {
            data: data,
            total: data.length,
        }
    },
    
    getOne: async() => { throw new Error('This function is not present in mock') },
    create: async() => { throw new Error('This function is not present in mock') },
    update: async() => { throw new Error('This function is not present in mock') },
    deleteOne: async() => { throw new Error('This function is not present in mock') },
    
    getApiUrl: () => '',


}