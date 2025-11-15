import { isNotEmpty, IsNotEmpty, IsNumber, isNumber, IsPositive, isPositive, IsString, Length, Matches, Max, Min } from "class-validator"

export class CreatePokemonDto {

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
    @Length(3, 50, { message: 'El nombre debe tener entre 3 y 50 caracteres.' })
    @Matches(/^[A-Za-z\s]+$/, { message: 'El nombre solo puede contener letras y espacios.' })
    name: string;

    @IsNumber({}, { message: 'El número debe ser un número válido.' })
    @Min(1, { message: 'El número debe ser mayor o igual a 1.' })
    @Max(1000, { message: 'El número no puede ser mayor a 1000.' })
    @IsPositive()
    no: number;

}
