import { HOST_API } from "./environment";

export const getDataBrand = async () => {
    const token: string | null = localStorage.getItem('access_token')

    const myHeaders: any = new Headers();
    myHeaders.append('Authorization', `Bearer ${token}`);
    
    const requestOptions: object = {
        method: 'GET',
        headers: myHeaders
    }

    const url: string = `${HOST_API}/product-management/brand`;

    interface BrandInterface {
        id: number,
        brand_name: string,
        brand_code: string,
        image: string,
        createdAt: string,
        updatedAt: string,
        deletedAt: string
    }

    const response = await fetch(url, requestOptions);
    const responseResult: BrandInterface[] = await response.json();

    return responseResult;
}