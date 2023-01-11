export interface IProduct {
    id?: number;
    name?: string;
    orderCount?: string;
    color?: string;
    size?: string;
    model?: string;
    price?: string;
    currency?: string;
    categoryId?: number;
}

export class Product implements IProduct {
    constructor(
        public id?: number,
        public name?: string,
        public orderCount?: string,
        public color?: string,
        public size?: string,
        public model?: string,
        public price?: string,
        public currency?: string,
        public categoryId?: number
    ) { }
}
