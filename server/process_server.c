// process_server.c (Backend - Windows executable)
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    int n = atoi(argv[1]);
    int fact = 1;

    for (int i = 1; i <= n; i++) {
        fact *= i;
    }

    printf("%d", fact);
    return 0;
}
