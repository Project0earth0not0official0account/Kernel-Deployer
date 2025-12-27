org 0x7C00
bits 16

start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    sti

    mov ax, 0x0003
    int 0x10

    mov [BOOT_DRIVE], dl

    mov ax, 0x8000
    mov es, ax
    mov bx, 0x0000
    mov ch, 0
    mov cl, 2
    mov dh, 0
    mov dl, [BOOT_DRIVE]
    mov al, 4
    int 0x13

    jmp 0x8000:0x0000

BOOT_DRIVE: db 0

times 510-($-$$) db 0
dw 0xAA55
