import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateSalaDto {
  @ApiProperty({ example: 'Sala 1' }) @IsString() @MinLength(1) nombre: string;
  @ApiProperty({ example: 120 }) @IsInt() @IsPositive() capacidad: number;
  @ApiProperty({ enum: ['2D', '3D', 'IMAX'], example: '3D' }) @IsIn(['2D', '3D', 'IMAX']) tipo: string;
}
