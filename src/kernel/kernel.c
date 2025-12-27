#include <stdint.h>

#define VIDEO_MEMORY 0xB8000
#define SCREEN_WIDTH 80
#define SCREEN_HEIGHT 25

#define WHITE_ON_BLACK 0x0F
#define HIGHLIGHT      0x1F

volatile uint16_t* video = (volatile uint16_t*)VIDEO_MEMORY;

const char title[] = {
    0x92,0x96,0x8A,0x20,0x88,0x20,
    0x8A,0x8D,0x8E,0x8F,0x8A,0x80,0
};

const char call_btn[]   = "[  \x82\x9B\x87\x8E\x82  ]";
const char call_btn_h[] = "[>>>\x82\x9B\x87\x8E\x82<<<]";

void clear_screen(void) {
    for (int i = 0; i < SCREEN_WIDTH * SCREEN_HEIGHT; i++) {
        video[i] = (WHITE_ON_BLACK << 8) | ' ';
    }
}

void print(const char* s, uint8_t color, int row, int col) {
    int i = 0;
    while (s[i]) {
        video[row * SCREEN_WIDTH + col + i] =
            (color << 8) | s[i];
        i++;
    }
}

void kernel_main(void) {
    clear_screen();
    print(title, WHITE_ON_BLACK, 5, 10);
    print(call_btn_h, HIGHLIGHT, 10, 25);

    for (;;) {
        __asm__ volatile ("hlt");
    }
}

void _start(void) {
    kernel_main();
    for (;;);
}
