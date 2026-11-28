import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';
export class CreatePeliculaDto {
  @ApiProperty({ example: 'Interestelar' }) @IsString() titulo: string;
  @ApiProperty({ example: 'Viaje espacial...' }) @IsString() sinopsis: string;
  @ApiProperty({ example: 169 }) @IsInt() @IsPositive() duracionMin: number;
  @ApiProperty({ enum: ['ATP', '+13', '+18'], example: '+13' }) @IsIn(['ATP', '+13', '+18']) clasificacion: string;
  @ApiPropertyOptional({ type: [Number], example: [1, 2] }) @IsOptional() @IsArray() @IsInt({ each: true }) idGeneros?: number[];
}
