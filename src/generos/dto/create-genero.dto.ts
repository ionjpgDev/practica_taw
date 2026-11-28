import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';
export class CreateGeneroDto {
  @ApiProperty({ example: 'Acción' }) @IsString() @MinLength(1) nombre: string;
  @ApiProperty({ example: 'Películas con acción y aventura' }) @IsString() descripcion: string;
}
