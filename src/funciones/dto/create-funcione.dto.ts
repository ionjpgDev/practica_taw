import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateFuncioneDto {
  @ApiProperty({ example: 1 }) @IsInt() @Min(1) idSala: number;
  @ApiProperty({ example: 1 }) @IsInt() @Min(1) idPelicula: number;
  @ApiProperty({ example: '2026-12-20T18:30:00.000Z' }) @IsDateString() fechaHora: string;
  @ApiProperty({ example: 8.50 }) @IsNumber({ maxDecimalPlaces: 2 }) @IsPositive() precio: number;
}
