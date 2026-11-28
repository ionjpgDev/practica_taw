import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
export class CreateClienteDto {
  @ApiProperty({ example: 'Ana' }) @IsString() @MinLength(1) nombres: string;
  @ApiProperty({ example: 'García' }) @IsString() paterno: string;
  @ApiProperty({ example: 'López' }) @IsString() materno: string;
  @ApiProperty({ example: 'ana@example.com' }) @IsEmail() email: string;
}
