import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface ProductAppIOS extends RowDataPacket {
    Id: number;
    Name: string;
    Price: number;
    Img: string;
}

export const getAllProductsAppIOS = async () => {
    const [rows] = await pool.query<ProductAppIOS[]>(
        "SELECT * FROM ProductsAppIOS"
    );

    return {
        rows,
    };
};
